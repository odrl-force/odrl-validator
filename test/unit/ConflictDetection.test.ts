import 'jest-rdf';
import { DataFactory, Parser, Store } from 'n3';
import { EyelingReasoner } from 'n3-utility';
import { ODRL, RDF } from 'odrl-atomization';
import { RULES } from '../../src/rules/Rules';
import { DETECTION } from '../../src/util/Vocabulary';
import { blanknodeify } from '../util/RDFUtil';
import { DPV, DPVODRL, TEST } from '../util/Util';

const { quad } = DataFactory;

const PREFIXES = `
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix ex: <http://example.org/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

`;

// Runs the N3 rules and returns the conflicts found
async function conflictsOf(turtle: string) {
    const store = new Store(new Parser().parse(PREFIXES + turtle));
    const result = await new EyelingReasoner().reason(store, RULES);
    return result.getQuads(null, RDF.terms.type, DETECTION.terms.Conflict, null);
}

// Runs the N3 rules and returns the reason of each conflict found
async function reasonsOf(turtle: string) {
    const store = new Store(new Parser().parse(PREFIXES + turtle));
    const result = await new EyelingReasoner().reason(store, RULES);
    return result.getObjects(null, DETECTION.terms.reason, null).map(object => object.value);
}

// A permission and a prohibition with the same assignee, target and action
const PERMISSION_AND_PROHIBITION = `
    ex:perm a odrl:Permission ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read .
    ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read .
`;


describe('The conflict detection rules', () => {

    test('I3: fires a conflict detection error when two constraints in a rule have the same left operand and operator, but a different right operand.', async () => {

        const policy = [
            quad(TEST.terms.permission1, RDF.terms.type, ODRL.terms.Permission),
            quad(TEST.terms.permission1, ODRL.terms.assignee, TEST.terms.alice),
            quad(TEST.terms.permission1, ODRL.terms.target, TEST.terms.resourceX),
            quad(TEST.terms.permission1, ODRL.terms.action, ODRL.terms.read),

            quad(TEST.terms.permission1, ODRL.terms.constraint, TEST.terms.constraint1),
            quad(TEST.terms.permission1, ODRL.terms.constraint, TEST.terms.constraint2),

            quad(TEST.terms.constraint1, RDF.terms.type, ODRL.terms.Constraint),
            quad(TEST.terms.constraint1, ODRL.terms.leftOperand, DPVODRL.terms.Purpose),
            quad(TEST.terms.constraint1, ODRL.terms.operator, ODRL.terms.eq),
            quad(TEST.terms.constraint1, ODRL.terms.rightOperand, DPV.terms.Advertising),

            quad(TEST.terms.constraint2, RDF.terms.type, ODRL.terms.Constraint),
            quad(TEST.terms.constraint2, ODRL.terms.leftOperand, DPVODRL.terms.Purpose),
            quad(TEST.terms.constraint2, ODRL.terms.operator, ODRL.terms.eq),
            quad(TEST.terms.constraint2, ODRL.terms.rightOperand, DPV.terms.NonCommercialResearch),
        ];

        const rules = RULES
        const reasoner = new EyelingReasoner();

        const inference = await reasoner.reason(new Store(policy), rules)

        const createNode = DataFactory.blankNode()
        const expected = [
            quad(createNode, RDF.terms.type, DETECTION.terms.Conflict),
            quad(createNode, RDF.terms.type, DETECTION.terms.ConstraintConflict),
            quad(createNode, DETECTION.terms.rules, TEST.terms.constraint2),
            quad(createNode, DETECTION.terms.rules, TEST.terms.constraint1),
            quad(
                createNode,
                DETECTION.terms.reason,
                DataFactory.literal('A rule with constraints with the same left operand and the equals operator can never be satisfied if the right operands differ')
            ),
        ];        
        expect(blanknodeify(inference.getQuads(null, null, null, null))).toBeRdfIsomorphic(expected);
    });

    test('eq 5 and eq 7 on the same left operand give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 7 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq 5 and eq 5.0 are the same value, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 5.0 .
        `);
        expect(conflicts).toHaveLength(0);
    });

    test('two pairs of incompatible constraints in the same rule give two conflicts', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2, ex:c3, ex:c4 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:ES .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:FR .
            ex:c3 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 5 .
            ex:c4 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 7 .
        `);
        expect(conflicts).toHaveLength(2);
    });


    test('eq and neq with the same string value give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:ES .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:spatial ; odrl:operator odrl:neq ; odrl:rightOperand ex:ES .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq 5 and neq 5.0 are the same numeric value, so they give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:neq ; odrl:rightOperand 5.0 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq and neq with different values give no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:ES .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:spatial ; odrl:operator odrl:neq ; odrl:rightOperand ex:FR .
        `);
        expect(conflicts).toHaveLength(0);
    });

    test('lt 2025 and gt 2027 leave no possible date, so they give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:dateTime ; odrl:operator odrl:lt ; odrl:rightOperand "2025-01-01T00:00:00Z"^^xsd:dateTime .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:dateTime ; odrl:operator odrl:gt ; odrl:rightOperand "2027-01-01T00:00:00Z"^^xsd:dateTime .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('lt 5 and gt 5 leave no possible value, so they give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lt ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gt ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('gt 2025 and lt 2027 leave a valid range, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:dateTime ; odrl:operator odrl:gt ; odrl:rightOperand "2025-01-01T00:00:00Z"^^xsd:dateTime .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:dateTime ; odrl:operator odrl:lt ; odrl:rightOperand "2027-01-01T00:00:00Z"^^xsd:dateTime .
        `);
        expect(conflicts).toHaveLength(0);
    });
    

    test('lt 5 and gteq 5 leave no possible value, so they give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lt ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gteq ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('lt 6 and gteq 5 leave a valid range, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lt ; odrl:rightOperand 6 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gteq ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(0);
    });


    test('lteq 5 and gt 5 leave no possible value, so they give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lteq ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gt ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('lteq 6 and gt 5 leave a valid range, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lteq ; odrl:rightOperand 6 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gt ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(0);
    });


    test('lteq 4 and gteq 5 leave no possible value, so they give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lteq ; odrl:rightOperand 4 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gteq ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('lteq 5 and gteq 5 still allow the value 5, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lteq ; odrl:rightOperand 5 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gteq ; odrl:rightOperand 5 .
        `);
        expect(conflicts).toHaveLength(0);
    });


    test('eq 10 and lt 10 give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 10 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lt ; odrl:rightOperand 10 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq 9 and lt 10 give no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 9 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lt ; odrl:rightOperand 10 .
        `);
        expect(conflicts).toHaveLength(0);
    });

        
    test('eq 11 and lteq 10 give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 11 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lteq ; odrl:rightOperand 10 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq 10 and lteq 10 still allow the value 10, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 10 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:lteq ; odrl:rightOperand 10 .
        `);
        expect(conflicts).toHaveLength(0);
    });

   
    test('eq 3 and gt 3 give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 3 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gt ; odrl:rightOperand 3 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq 4 and gt 3 give no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 4 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gt ; odrl:rightOperand 3 .
        `);
        expect(conflicts).toHaveLength(0);
    });

    test('eq 3 and gteq 4 give a conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 3 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gteq ; odrl:rightOperand 4 .
        `);
        expect(conflicts).toHaveLength(1);
    });

    test('eq 4 and gteq 4 still allow the value 4, so no conflict', async () => {
        const conflicts = await conflictsOf(`
            ex:perm odrl:constraint ex:c1, ex:c2 .
            ex:c1 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 4 .
            ex:c2 a odrl:Constraint ; odrl:leftOperand odrl:count ; odrl:operator odrl:gteq ; odrl:rightOperand 4 .
        `);
        expect(conflicts).toHaveLength(0);
    });

    // Deontic conflict obligation/duty vs prohibition
    
    test('obligation vs prohibition in the same policy give a conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:obligation ex:duty ; odrl:prohibition ex:proh .
            ex:duty a odrl:Duty ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('This duty can never be fulfilled');
    });

    test('obligation vs prohibition with a different action give no conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:obligation ex:duty ; odrl:prohibition ex:proh .
            ex:duty a odrl:Duty ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read .
        `);
        expect(reasons).toHaveLength(0);
    });

    test('obligation and prohibition in different policies give no conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy1 odrl:obligation ex:duty .
            ex:policy2 odrl:prohibition ex:proh .
            ex:duty a odrl:Duty ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
        `);
        expect(reasons).toHaveLength(0);
    });

    test('a duty inside a permission that is prohibited -> the permission can never be exercised', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:permission ex:perm ; odrl:prohibition ex:proh .
            ex:perm a odrl:Permission ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:duty ex:duty .
            ex:duty a odrl:Duty ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('The permission can never be exercised');
    });

    test('a duty inside a permission with a different action than the prohibition gives no conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:permission ex:perm ; odrl:prohibition ex:proh .
            ex:perm a odrl:Permission ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:duty ex:duty .
            ex:duty a odrl:Duty ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:print .
        `);
        expect(reasons).toHaveLength(0);
    });

    // Deontic conflict permission vs prohibition

    test('permission vs prohibition without conflict strategy -> the policy is void by default', async () => {
        const reasons = await reasonsOf(PERMISSION_AND_PROHIBITION + `
            ex:policy odrl:permission ex:perm ; odrl:prohibition ex:proh .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('by default (odrl:invalid) the whole policy is void');
    });

    test('permission vs prohibition with odrl:invalid -> the policy is void', async () => {
        const reasons = await reasonsOf(PERMISSION_AND_PROHIBITION + `
            ex:policy odrl:conflict odrl:invalid ; odrl:permission ex:perm ; odrl:prohibition ex:proh .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('The conflict strategy is odrl:invalid, so the whole policy is void');
    });

    test('permission vs prohibition with odrl:perm -> the permission takes precedence', async () => {
        const reasons = await reasonsOf(PERMISSION_AND_PROHIBITION + `
            ex:policy odrl:conflict odrl:perm ; odrl:permission ex:perm ; odrl:prohibition ex:proh .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('the permission takes precedence');
    });

    test('permission vs prohibition with odrl:prohibit -> the prohibition takes precedence', async () => {
        const reasons = await reasonsOf(PERMISSION_AND_PROHIBITION + `
            ex:policy odrl:conflict odrl:prohibit ; odrl:permission ex:perm ; odrl:prohibition ex:proh .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('the prohibition takes precedence');
    });

    test('permission vs prohibition with a profile conflict strategy -> the message names the strategy', async () => {
        const reasons = await reasonsOf(PERMISSION_AND_PROHIBITION + `
            ex:policy odrl:conflict ex:myStrategy ; odrl:permission ex:perm ; odrl:prohibition ex:proh .
        `);
        expect(reasons).toHaveLength(1);
        expect(reasons[0]).toContain('profile conflict strategy http://example.org/myStrategy');
    });

    test('permission and prohibition in different policies give no conflict', async () => {
        const reasons = await reasonsOf(PERMISSION_AND_PROHIBITION + `
            ex:policy1 odrl:permission ex:perm .
            ex:policy2 odrl:prohibition ex:proh .
        `);
        expect(reasons).toHaveLength(0);
    });

    // Deontic conflict with constraints 

    test('permission and prohibition that never apply at the same time give no conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:permission ex:perm ; odrl:prohibition ex:proh .
            ex:perm a odrl:Permission ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:constraint ex:c1 .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:constraint ex:c2 .
            ex:c1 odrl:leftOperand odrl:dateTime ; odrl:operator odrl:lt ; odrl:rightOperand "2025-01-01T00:00:00Z"^^xsd:dateTime .
            ex:c2 odrl:leftOperand odrl:dateTime ; odrl:operator odrl:gt ; odrl:rightOperand "2027-01-01T00:00:00Z"^^xsd:dateTime .
        `);
        expect(reasons).toHaveLength(0);
    });

    test('permission and prohibition that can apply at the same time give a conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:permission ex:perm ; odrl:prohibition ex:proh .
            ex:perm a odrl:Permission ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:constraint ex:c1 .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:constraint ex:c2 .
            ex:c1 odrl:leftOperand odrl:dateTime ; odrl:operator odrl:lt ; odrl:rightOperand "2025-01-01T00:00:00Z"^^xsd:dateTime .
            ex:c2 odrl:leftOperand odrl:dateTime ; odrl:operator odrl:gt ; odrl:rightOperand "2023-01-01T00:00:00Z"^^xsd:dateTime .
        `);
        expect(reasons).toHaveLength(1);
    });

    test('permission and prohibition with conditions on different left operands give a conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:permission ex:perm ; odrl:prohibition ex:proh .
            ex:perm a odrl:Permission ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:constraint ex:c1 .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:read ; odrl:constraint ex:c2 .
            ex:c1 odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:ES .
            ex:c2 odrl:leftOperand odrl:count ; odrl:operator odrl:eq ; odrl:rightOperand 5 .
        `);
        expect(reasons).toHaveLength(1);
    });

    test('obligation and prohibition that never apply at the same time give no conflict', async () => {
        const reasons = await reasonsOf(`
            ex:policy odrl:obligation ex:duty ; odrl:prohibition ex:proh .
            ex:duty a odrl:Duty ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete ; odrl:constraint ex:c1 .
            ex:proh a odrl:Prohibition ; odrl:assignee ex:bob ; odrl:target ex:data ; odrl:action odrl:delete ; odrl:constraint ex:c2 .
            ex:c1 odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:ES .
            ex:c2 odrl:leftOperand odrl:spatial ; odrl:operator odrl:eq ; odrl:rightOperand ex:FR .
        `);
        expect(reasons).toHaveLength(0);
    });
    
});