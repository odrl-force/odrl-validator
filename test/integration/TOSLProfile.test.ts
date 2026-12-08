import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { Parser } from 'n3';
import { ODRLValidator } from '../../src/Validator';
import { SHAPES } from '../../src/shapes/Shapes';
import { addProfileToShape } from '../../src/profiles/Profile';
import { TOSL_PROFILE } from '../../src/profiles/ToslProfile';

const TOSL = 'https://w3id.org/tosl/';

// Example policies modelled with TOSL: one file per clause or rule of the contract, plus the full contract.
const EXAMPLES_DIR = join(__dirname, '..', '..', 'data', 'profiles', 'tosl');
const EXAMPLES = [ 'elsevier', 'openai' ].flatMap((dir): string[] => readdirSync(join(EXAMPLES_DIR, dir))
    .filter((file): boolean => file.endsWith('.ttl')).sort().map((file): string => `${dir}/${file}`));

/**
 * Examples that are not valid ODRL: they put TOSL properties on a policy or rule.
 * Such properties are not an extension point of the ODRL Profile mechanism (ODRL IM §3.3), which only allows
 * Policy/Rule subclasses, odrl:relation/odrl:function/odrl:operand subproperties and
 * Action/LeftOperand/RightOperand/Operator/ConflictTerm instances.
 * The closed :PolicyShape and :RuleShape therefore reject them (sh:ClosedConstraintComponent).
 */
const INVALID_EXAMPLES: Record<string, string[]> = {
    'elsevier/API_Service_Agreement_2017.ttl': [ 'onDispute', 'trigger' ],
    'elsevier/clause-1.2.ttl': [ 'trigger' ],
    'elsevier/clause-6.ttl': [ 'onDispute' ],
    'openai/Europe_terms_of_use_2024.ttl': [ 'onDispute', 'limitationOfLiability', 'liability' ],
    'openai/openai_28_liability04.ttl': [ 'limitationOfLiability' ],
    'openai/openai_29_liability05.ttl': [ 'liability' ],
    'openai/openai_31_litigation01.ttl': [ 'onDispute' ],
    'openai/openai_32_litigation02.ttl': [ 'onDispute' ],
    'openai/openai_40_litigation03.ttl': [ 'onDispute' ],
};
const VALID = EXAMPLES.filter((file): boolean => !(file in INVALID_EXAMPLES));
const INVALID = Object.entries(INVALID_EXAMPLES);

function parse(file: string) {
    return new Parser({ baseIRI: 'http://example.com/' }).parse(readFileSync(join(EXAMPLES_DIR, file), 'utf8'));
}

describe('The TOSL profile', () => {

    const validator = new ODRLValidator({
        shape: addProfileToShape(new Parser().parse(SHAPES), new Parser().parse(TOSL_PROFILE)),
    });

    it('lists only existing examples as invalid.', () => {
        expect(EXAMPLES).toEqual(expect.arrayContaining(Object.keys(INVALID_EXAMPLES)));
    });

    // A TOSL term that the profile does not add would be a violation, so a valid result means the profile works.
    test.each(VALID)('validates the example %s.', async (file) => {
        const result = await validator.validate(parse(file));

        expect(result.valid).toBe(true);
    });

    test.each(INVALID)('rejects the example %s, which uses the non-ODRL properties %j.', async (file, properties) => {
        const quads = parse(file);
        // The example must still use the properties it is rejected for, otherwise this list is out of date.
        const predicates = new Set(quads.map((quad): string => quad.predicate.value));
        for (const property of properties) {
            expect(predicates).toContain(TOSL + property);
        }

        const result = await validator.validate(quads);

        expect(result.valid).toBe(false);
    });
});
