export const SHAPES: string = `@prefix dct: <http://purl.org/dc/terms/> .
@prefix ex: <http://example.org/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

<http://example.com/PolicyShape> a sh:NodeShape ;
  sh:targetClass odrl:Policy ;
  sh:targetSubjectsOf odrl:permission, odrl:prohibition, odrl:obligation ;
  sh:nodeKind sh:IRI ;
  sh:message "Policies must be identified by an IRI." ;
  sh:closed true ;
  sh:property [
    sh:message "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." ;
    sh:path rdf:type ;
    sh:qualifiedValueShape [
      sh:in (odrl:Policy odrl:Agreement odrl:Assertion odrl:Offer odrl:Privacy odrl:Request odrl:Set odrl:Ticket)
    ] ;
    sh:qualifiedMinCount 1
  ], [
    sh:path odrl:attributedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:attributingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:compensatedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:compensatingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:consentedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:consentingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:contractedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:contractingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:informedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:informingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:trackedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:trackingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:output ;
    sh:node <http://example.com/AssetValueShape>
  ], [
    sh:message "A Policy may have at most one output." ;
    sh:path odrl:output ;
    sh:maxCount 1
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "A Policy may have one uid, and it must be an IRI." ;
    sh:path odrl:uid ;
    sh:maxCount 1
  ], [
    sh:message "Policies must have at least one permission, obligation or prohibition." ;
    sh:path [
      sh:alternativePath (odrl:permission odrl:prohibition odrl:obligation)
    ] ;
    sh:minCount 1
  ], [
    sh:path odrl:permission ;
    sh:node <http://example.com/PermissionShape>
  ], [
    sh:message "A permission must be an odrl:Permission, not a Prohibition or Duty." ;
    sh:path odrl:permission ;
    sh:not [
      sh:or ([
        sh:class odrl:Prohibition
      ] [
        sh:class odrl:Duty
      ])
    ]
  ], [
    sh:path odrl:obligation ;
    sh:node <http://example.com/DutyShape>
  ], [
    sh:message "An obligation must be an odrl:Duty, not a Permission or Prohibition." ;
    sh:path odrl:obligation ;
    sh:not [
      sh:or ([
        sh:class odrl:Permission
      ] [
        sh:class odrl:Prohibition
      ])
    ]
  ], [
    sh:path odrl:prohibition ;
    sh:node <http://example.com/ProhibitionShape>
  ], [
    sh:message "A prohibition must be an odrl:Prohibition, not a Permission or Duty." ;
    sh:path odrl:prohibition ;
    sh:not [
      sh:or ([
        sh:class odrl:Permission
      ] [
        sh:class odrl:Duty
      ])
    ]
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "Profile must be an IRI." ;
    sh:path odrl:profile
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "inheritFrom must reference an existing odrl:Policy." ;
    sh:path odrl:inheritFrom ;
    sh:class odrl:Policy
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "Conflict strategy must appear at most once and be a ConflictTerm: odrl:perm, odrl:prohibit, or odrl:invalid." ;
    sh:path odrl:conflict ;
    sh:maxCount 1
  ] ;
  sh:ignoredProperties <http://example.com/DcTermsClosedList> .

odrl:Agreement rdfs:subClassOf odrl:Policy .

odrl:Assertion rdfs:subClassOf odrl:Policy .

odrl:Offer rdfs:subClassOf odrl:Policy .

odrl:Privacy rdfs:subClassOf odrl:Policy .

odrl:Request rdfs:subClassOf odrl:Policy .

odrl:Set rdfs:subClassOf odrl:Policy .

odrl:Ticket rdfs:subClassOf odrl:Policy .

<http://example.com/DcTermsClosedList> rdf:first dct:abstract ;
  rdf:rest (dct:accessRights dct:accrualMethod dct:accrualPeriodicity dct:accrualPolicy dct:alternative dct:audience dct:available dct:bibliographicCitation dct:conformsTo dct:contributor dct:coverage dct:created dct:creator dct:date dct:dateAccepted dct:dateCopyrighted dct:dateSubmitted dct:description dct:educationLevel dct:extent dct:format dct:hasFormat dct:hasPart dct:hasVersion dct:identifier dct:instructionalMethod dct:isFormatOf dct:isPartOf dct:isReferencedBy dct:isReplacedBy dct:isRequiredBy dct:isVersionOf dct:issued dct:language dct:license dct:mediator dct:medium dct:modified dct:provenance dct:publisher dct:references dct:relation dct:replaces dct:requires dct:rights dct:rightsHolder dct:source dct:spatial dct:subject dct:tableOfContents dct:temporal dct:title dct:type dct:valid) .

<http://example.com/PartyValueShape> a sh:NodeShape ;
  sh:message "A party function should refer to a supported party or a blank node with rdf:value." ;
  sh:or ([
    sh:node <http://example.com/PartyShape>
  ] [
    sh:node <http://example.com/PartyCollectionShape>
  ]) .

<http://example.com/AssetValueShape> a sh:NodeShape ;
  sh:message "An asset relation should refer to a supported asset or a blank node with rdf:value." ;
  sh:or ([
    sh:node <http://example.com/AssetShape>
  ] [
    sh:node <http://example.com/AssetCollectionShape>
  ]) .

<http://example.com/PermissionShape> a sh:NodeShape ;
  sh:targetClass odrl:Permission ;
  sh:property [
    sh:message "A Permission must have one odrl:target." ;
    sh:path odrl:target ;
    sh:maxCount 1 ;
    sh:minCount 1
  ], [
    sh:message "Each Permission duty must conform to ODRL duty." ;
    sh:path odrl:duty ;
    sh:node <http://example.com/DutyShape>
  ], [
    sh:message "A duty must be an odrl:Duty, not a Permission or Prohibition." ;
    sh:path odrl:duty ;
    sh:not [
      sh:or ([
        sh:class odrl:Permission
      ] [
        sh:class odrl:Prohibition
      ])
    ]
  ] ;
  sh:node <http://example.com/RuleShape> .

<http://example.com/DutyShape> a sh:NodeShape ;
  sh:targetClass odrl:Duty ;
  sh:property [
    sh:message "Each Duty consequence must conform to ODRL duty." ;
    sh:path odrl:consequence ;
    sh:node <http://example.com/DutyShape>
  ], [
    sh:message "A consequence must be an odrl:Duty, not a Permission or Prohibition." ;
    sh:path odrl:consequence ;
    sh:not [
      sh:or ([
        sh:class odrl:Permission
      ] [
        sh:class odrl:Prohibition
      ])
    ]
  ] ;
  sh:node <http://example.com/RuleShape> .

<http://example.com/ProhibitionShape> a sh:NodeShape ;
  sh:targetClass odrl:Prohibition ;
  sh:property [
    sh:message "A Prohibition must have one odrl:target." ;
    sh:path odrl:target ;
    sh:maxCount 1 ;
    sh:minCount 1
  ], [
    sh:message "Each Prohibition remedy must conform to ODRL duty." ;
    sh:path odrl:remedy ;
    sh:node [
      sh:property [
        sh:message "A remedy must not have a consequence." ;
        sh:path odrl:consequence ;
        sh:maxCount 0
      ] ;
      sh:node <http://example.com/DutyShape>
    ]
  ], [
    sh:message "A remedy must be an odrl:Duty, not a Permission or Prohibition." ;
    sh:path odrl:remedy ;
    sh:not [
      sh:or ([
        sh:class odrl:Permission
      ] [
        sh:class odrl:Prohibition
      ])
    ]
  ] ;
  sh:node <http://example.com/RuleShape> .

<http://example.com/ConflictStrategyShape> a sh:NodeShape ;
  sh:targetClass odrl:Policy, odrl:Agreement, odrl:Offer, odrl:Set ;
  sh:property [
    sh:message "The conflict strategy must be odrl:perm, odrl:prohibit or odrl:invalid, or a conflict term defined in a loaded profile." ;
    sh:path odrl:conflict ;
    sh:in (odrl:perm odrl:prohibit odrl:invalid) ;
    sh:severity sh:Violation
  ] .

<http://example.com/SetPolicyShape> a sh:NodeShape ;
  sh:targetClass odrl:Set ;
  sh:node <http://example.com/PolicyShape> .

<http://example.com/OfferPolicyShape> a sh:NodeShape ;
  sh:targetClass odrl:Offer ;
  sh:property [
    sh:path odrl:permission ;
    sh:node <http://example.com/OfferPermissionShape>
  ], [
    sh:path odrl:prohibition ;
    sh:node <http://example.com/OfferProhibitionShape>
  ], [
    sh:path odrl:obligation ;
    sh:node <http://example.com/OfferDutyShape>
  ] ;
  sh:node <http://example.com/PolicyShape> .

<http://example.com/OfferPermissionShape> a sh:NodeShape ;
  sh:node <http://example.com/PermissionShape>, <http://example.com/OfferRequiredAssignerShape> .

<http://example.com/OfferProhibitionShape> a sh:NodeShape ;
  sh:node <http://example.com/ProhibitionShape>, <http://example.com/OfferRequiredAssignerShape> .

<http://example.com/OfferDutyShape> a sh:NodeShape ;
  sh:node <http://example.com/DutyShape>, <http://example.com/OfferRequiredAssignerShape> .

<http://example.com/AgreementPolicyShape> a sh:NodeShape ;
  sh:targetClass odrl:Agreement ;
  sh:property [
    sh:path odrl:permission ;
    sh:node <http://example.com/AgreementPermissionShape>
  ], [
    sh:path odrl:prohibition ;
    sh:node <http://example.com/AgreementProhibitionShape>
  ], [
    sh:path odrl:obligation ;
    sh:node <http://example.com/AgreementDutyShape>
  ] ;
  sh:node <http://example.com/PolicyShape> .

<http://example.com/AgreementPermissionShape> a sh:NodeShape ;
  sh:node <http://example.com/PermissionShape>, <http://example.com/AgreementRequiredAssignerShape>, <http://example.com/AgreementRequiredAssigneeShape> .

<http://example.com/AgreementProhibitionShape> a sh:NodeShape ;
  sh:node <http://example.com/ProhibitionShape>, <http://example.com/AgreementRequiredAssignerShape>, <http://example.com/AgreementRequiredAssigneeShape> .

<http://example.com/AgreementDutyShape> a sh:NodeShape ;
  sh:node <http://example.com/DutyShape>, <http://example.com/AgreementRequiredAssignerShape>, <http://example.com/AgreementRequiredAssigneeShape> .

<http://example.com/RuleShape> a sh:NodeShape ;
  sh:targetClass odrl:Prohibition, odrl:Duty, odrl:Permission ;
  sh:message "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." ;
  sh:closed true ;
  sh:property [
    sh:path odrl:duty
  ], [
    sh:path odrl:remedy
  ], [
    sh:path odrl:consequence
  ], [
    sh:path <http://example.org/ns/derivedFrom>
  ], [
    sh:path rdf:type
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "A Rule may have one uid, and it must be an IRI." ;
    sh:path odrl:uid ;
    sh:maxCount 1
  ], [
    sh:message "A Rule must have one action." ;
    sh:path odrl:action ;
    sh:maxCount 1 ;
    sh:minCount 1
  ], [
    sh:nodeKind sh:BlankNodeOrIRI ;
    sh:message "Action should be a supported action or a blank node with rdf:value and odrl:refinement." ;
    sh:path odrl:action ;
    sh:or ([
      sh:node <http://example.com/ActionShape>
    ] [
      sh:nodeKind sh:BlankNode
    ])
  ], [
    sh:message "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." ;
    sh:path odrl:action ;
    sh:or ([
      sh:node <http://example.com/AllowedActionValueShape>
    ] [
      sh:nodeKind sh:BlankNode
    ]) ;
    sh:severity sh:Violation
  ], [
    sh:path (odrl:action rdf:value) ;
    sh:node <http://example.com/AllowedActionValueShape> ;
    sh:severity sh:Violation
  ], [
    sh:message "A Rule may have one target." ;
    sh:path odrl:target ;
    sh:maxCount 1
  ], [
    sh:message "Target should be a supported asset or a blank node with rdf:value." ;
    sh:path odrl:target ;
    sh:or ([
      sh:node <http://example.com/AssetShape>
    ] [
      sh:node <http://example.com/AssetCollectionShape>
    ])
  ], [
    sh:message "Target should be a Asset or AssetCollection." ;
    sh:path odrl:target ;
    sh:or ([
      sh:class odrl:Asset
    ] [
      sh:class odrl:AssetCollection
    ]) ;
    sh:severity sh:Warning
  ], [
    sh:message "A Rule may have at most one assignee." ;
    sh:path odrl:assignee ;
    sh:maxCount 1
  ], [
    sh:message "Assignee should be a supported party or a blank node with rdf:value." ;
    sh:path odrl:assignee ;
    sh:or ([
      sh:node <http://example.com/PartyShape>
    ] [
      sh:node <http://example.com/PartyCollectionShape>
    ])
  ], [
    sh:message "The assignee should be a Party or PartyCollection." ;
    sh:path odrl:assignee ;
    sh:or ([
      sh:class odrl:Party
    ] [
      sh:class odrl:PartyCollection
    ]) ;
    sh:severity sh:Warning
  ], [
    sh:message "A Rule may have at most one assigner." ;
    sh:path odrl:assigner ;
    sh:maxCount 1
  ], [
    sh:message "Assigner should be a supported party or a blank node with rdf:value." ;
    sh:path odrl:assigner ;
    sh:or ([
      sh:node <http://example.com/PartyShape>
    ] [
      sh:node <http://example.com/PartyCollectionShape>
    ])
  ], [
    sh:message "The assigner should be a Party or PartyCollection." ;
    sh:path odrl:assigner ;
    sh:or ([
      sh:class odrl:Party
    ] [
      sh:class odrl:PartyCollection
    ]) ;
    sh:severity sh:Warning
  ], [
    sh:path odrl:attributedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:attributingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:compensatedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:compensatingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:consentedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:consentingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:contractedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:contractingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:informedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:informingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:trackedParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:trackingParty ;
    sh:node <http://example.com/PartyValueShape>
  ], [
    sh:path odrl:output ;
    sh:node <http://example.com/AssetValueShape>
  ], [
    sh:message "A Rule may have at most one output." ;
    sh:path odrl:output ;
    sh:maxCount 1
  ], [
    sh:message "Each constraint must conform to ODRL constraint or ODRL logical constraint." ;
    sh:path odrl:constraint ;
    sh:or ([
      sh:node <http://example.com/ConstraintShape>
    ] [
      sh:node <http://example.com/LogicalConstraintShape>
    ])
  ], [
    sh:path odrl:constraint ;
    sh:node <http://example.com/AllowedConstraintValueShape> ;
    sh:severity sh:Violation
  ] ;
  sh:ignoredProperties <http://example.com/DcTermsClosedList> ;
  sh:or ([
    sh:class odrl:Permission
  ] [
    sh:class odrl:Prohibition
  ] [
    sh:class odrl:Duty
  ]) .

<http://example.com/ActionShape> a sh:NodeShape ;
  sh:property [
    sh:message "The value of odrl:includedIn should be either odrl:use or odrl:transfer." ;
    sh:path odrl:includedIn ;
    sh:in (odrl:use odrl:transfer) ;
    sh:maxCount 1
  ], [
    sh:message "Each implies value should be an Action." ;
    sh:path odrl:implies ;
    sh:node <http://example.com/AllowedActionValueShape>
  ] .

<http://example.com/AllowedActionValueShape> a sh:NodeShape ;
  sh:message "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." ;
  sh:or ([
    sh:in (odrl:acceptTracking odrl:aggregate odrl:anonymize odrl:annotate odrl:archive odrl:attribute odrl:compensate odrl:concurrentUse odrl:delete odrl:derive odrl:digitize odrl:display odrl:distribute odrl:ensureExclusivity odrl:execute odrl:extract odrl:give odrl:grantUse odrl:include odrl:index odrl:inform odrl:install odrl:modify odrl:move odrl:nextPolicy odrl:obtainConsent odrl:play odrl:present odrl:print odrl:read odrl:reproduce odrl:reviewPolicy odrl:sell odrl:stream odrl:synchronize odrl:textToSpeech odrl:transfer odrl:transform odrl:translate odrl:uninstall odrl:use odrl:watermark <http://creativecommons.org/ns#Attribution> <http://creativecommons.org/ns#CommercialUse> <http://creativecommons.org/ns#DerivativeWorks> <http://creativecommons.org/ns#Distribution> <http://creativecommons.org/ns#Notice> <http://creativecommons.org/ns#Reproduction> <http://creativecommons.org/ns#ShareAlike> <http://creativecommons.org/ns#Sharing> <http://creativecommons.org/ns#SourceCode> odrl:append odrl:appendTo odrl:copy odrl:export odrl:lease odrl:license odrl:lend odrl:pay odrl:preview odrl:secondaryUse odrl:share odrl:write odrl:writeTo odrl:adHocShare odrl:extractChar odrl:extractPage odrl:extractWord odrl:timedCount)
  ] [
    sh:class odrl:Action
  ]) ;
  sh:severity sh:Violation .

<http://example.com/AssetShape> a sh:NodeShape ;
  sh:targetClass odrl:Asset ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:message "An Asset may have one uid, and it must be an IRI." ;
    sh:path odrl:uid ;
    sh:maxCount 1
  ], [
    sh:message "partOf should point to an AssetCollection." ;
    sh:path odrl:partOf ;
    sh:node <http://example.com/AssetCollectionShape>
  ], [
    sh:message "An Asset must be partOf an AssetCollection, not a Party or PartyCollection." ;
    sh:path odrl:partOf ;
    sh:not [
      sh:or ([
        sh:class odrl:Party
      ] [
        sh:class odrl:PartyCollection
      ])
    ]
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "hasPolicy must point to a Policy IRI." ;
    sh:path odrl:hasPolicy
  ] .

<http://example.com/AssetCollectionShape> a sh:NodeShape ;
  sh:targetClass odrl:AssetCollection ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:message "An AssetCollection may have one source, and it must be an IRI." ;
    sh:path odrl:source ;
    sh:maxCount 1
  ], [
    sh:message "Each AssetCollection refinement must be a Constraint or LogicalConstraint." ;
    sh:path odrl:refinement ;
    sh:or ([
      sh:node <http://example.com/ConstraintShape>
    ] [
      sh:node <http://example.com/LogicalConstraintShape>
    ])
  ] .

<http://example.com/PartyShape> a sh:NodeShape ;
  sh:targetClass odrl:Party ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:message "A Party may have one uid, and it must be an IRI." ;
    sh:path odrl:uid ;
    sh:maxCount 1
  ], [
    sh:message "partOf should point to an PartyCollection." ;
    sh:path odrl:partOf ;
    sh:node <http://example.com/PartyCollectionShape>
  ], [
    sh:message "A Party must be partOf a PartyCollection, not an Asset or AssetCollection." ;
    sh:path odrl:partOf ;
    sh:not [
      sh:or ([
        sh:class odrl:Asset
      ] [
        sh:class odrl:AssetCollection
      ])
    ]
  ] .

<http://example.com/PartyCollectionShape> a sh:NodeShape ;
  sh:targetClass odrl:PartyCollection ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:message "A PartyCollection may have one source, and it must be an IRI." ;
    sh:path odrl:source ;
    sh:maxCount 1
  ], [
    sh:message "Each PartyCollection refinement must be a Constraint or LogicalConstraint." ;
    sh:path odrl:refinement ;
    sh:or ([
      sh:node <http://example.com/ConstraintShape>
    ] [
      sh:node <http://example.com/LogicalConstraintShape>
    ])
  ] .

<http://example.com/ConstraintShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:closed true ;
  sh:property [
    sh:message "A constraint must have the type of odrl:Constraint." ;
    sh:path rdf:type ;
    sh:hasValue odrl:Constraint
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "A Constraint may have one uid, and it must be an IRI." ;
    sh:path odrl:uid ;
    sh:maxCount 1
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "A Constraint may have one dataType." ;
    sh:path odrl:dataType ;
    sh:maxCount 1
  ], [
    sh:message "A Constraint may have at most one unit." ;
    sh:path odrl:unit ;
    sh:maxCount 1
  ], [
    sh:message "A Constraint may have one status." ;
    sh:path odrl:status ;
    sh:maxCount 1
  ], [
    sh:message "A Constraint must have one odrl:leftOperand." ;
    sh:path odrl:leftOperand ;
    sh:maxCount 1 ;
    sh:minCount 1
  ], [
    sh:message "A Constraint must have one odrl:operator." ;
    sh:path odrl:operator ;
    sh:maxCount 1 ;
    sh:minCount 1
  ], [
    sh:message "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." ;
    sh:path odrl:rightOperand ;
    sh:maxCount 1 ;
    sh:or ([
      sh:nodeKind sh:Literal
    ] [
      sh:nodeKind sh:IRI
    ] [
      sh:class odrl:RightOperand
    ] [
      sh:node <http://example.com/RightOperandListShape>
    ])
  ], [
    sh:message "A Constraint must declare exactly one odrl:rightOperandReference, given as an IRI or a list of IRIs." ;
    sh:path odrl:rightOperandReference ;
    sh:maxCount 1 ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/RightOperandReferenceListShape>
    ])
  ] ;
  sh:ignoredProperties <http://example.com/DcTermsClosedList> ;
  sh:xone ([
    sh:property [
      sh:message "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." ;
      sh:path odrl:rightOperand ;
      sh:minCount 1
    ]
  ] [
    sh:property [
      sh:message "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." ;
      sh:path odrl:rightOperandReference ;
      sh:minCount 1
    ]
  ]) .

<http://example.com/LogicalConstraintShape> a sh:NodeShape ;
  sh:targetClass odrl:LogicalConstraint ;
  sh:targetSubjectsOf odrl:or, odrl:xone, odrl:and, odrl:andSequence ;
  sh:closed true ;
  sh:property [
    sh:message "A logical constraint must have the type of odrl:LogicalConstraint." ;
    sh:path rdf:type ;
    sh:hasValue odrl:LogicalConstraint
  ], [
    sh:nodeKind sh:IRI ;
    sh:message "A Logical Constraint may have one uid, and it must be an IRI." ;
    sh:path odrl:uid ;
    sh:maxCount 1
  ], [
    sh:message "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." ;
    sh:path [
      sh:alternativePath (odrl:or odrl:xone odrl:and odrl:andSequence)
    ] ;
    sh:node <http://example.com/ConstraintListShape> ;
    sh:maxCount 1 ;
    sh:minCount 1
  ], [
    sh:path odrl:or
  ], [
    sh:path odrl:xone
  ], [
    sh:path odrl:and
  ], [
    sh:path odrl:andSequence
  ] ;
  sh:ignoredProperties <http://example.com/DcTermsClosedList> .

<http://example.com/AllowedConstraintValueShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:property [
    sh:message "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." ;
    sh:path odrl:leftOperand ;
    sh:or ([
      sh:in (odrl:absolutePosition odrl:absoluteSpatialPosition odrl:absoluteTemporalPosition odrl:absoluteSize odrl:count odrl:dateTime odrl:delayPeriod odrl:deliveryChannel odrl:elapsedTime odrl:event odrl:fileFormat odrl:industry odrl:language odrl:media odrl:meteredTime odrl:payAmount odrl:percentage odrl:product odrl:purpose odrl:recipient odrl:relativePosition odrl:relativeSpatialPosition odrl:relativeTemporalPosition odrl:relativeSize odrl:resolution odrl:spatial odrl:spatialCoordinates odrl:systemDevice odrl:timeInterval odrl:unitOfCount odrl:version odrl:virtualLocation)
    ] [
      sh:class odrl:LeftOperand
    ]) ;
    sh:severity sh:Violation
  ], [
    sh:message "The operator should be a standard ODRL operators or typed as odrl:Operator in a profile." ;
    sh:path odrl:operator ;
    sh:or ([
      sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq odrl:isA odrl:hasPart odrl:isPartOf odrl:isAllOf odrl:isAnyOf odrl:isNoneOf)
    ] [
      sh:class odrl:Operator
    ]) ;
    sh:severity sh:Violation
  ] .

<http://example.com/RefinementNeedsSourceShape> a sh:NodeShape ;
  sh:targetSubjectsOf odrl:refinement ;
  sh:message "A collection with refinement must have one source." ;
  sh:or ([
    sh:property [
      sh:path odrl:source ;
      sh:minCount 1
    ]
  ] [
    sh:property [
      sh:path rdf:value ;
      sh:minCount 1
    ]
  ]) .

<http://example.com/ActionRequiresProfileShape> a sh:NodeShape ;
  sh:targetClass odrl:Policy, odrl:Agreement, odrl:Offer, odrl:Set ;
  sh:message "An action outside the ODRL vocabulary requires a declared odrl:profile." ;
  sh:or ([
    sh:property [
      sh:path odrl:profile ;
      sh:minCount 1
    ]
  ] [
    sh:property [
      sh:path ([
        sh:alternativePath (odrl:permission odrl:prohibition odrl:obligation)
      ] odrl:action) ;
      sh:or ([
        sh:node <http://example.com/AllowedActionValueShape>
      ] [
        sh:nodeKind sh:Literal
      ] [
        sh:nodeKind sh:BlankNode
      ])
    ], [
      sh:path ([
        sh:alternativePath (odrl:permission odrl:prohibition odrl:obligation)
      ] odrl:action rdf:value) ;
      sh:node <http://example.com/AllowedActionValueShape>
    ]
  ]) .

<http://example.com/ConstraintVocabRequiresProfileShape> a sh:NodeShape ;
  sh:targetClass odrl:Policy, odrl:Agreement, odrl:Offer, odrl:Set ;
  sh:message "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." ;
  sh:or ([
    sh:property [
      sh:path odrl:profile ;
      sh:minCount 1
    ]
  ] [
    sh:property [
      sh:path ([
        sh:alternativePath (odrl:permission odrl:prohibition odrl:obligation)
      ] odrl:constraint) ;
      sh:node <http://example.com/AllowedConstraintValueShape>
    ]
  ]) .

<http://example.com/OfferRequiredAssignerShape> a sh:NodeShape ;
  sh:property [
    sh:message "An Offer rule must have one assigner." ;
    sh:path odrl:assigner ;
    sh:minCount 1
  ] .

<http://example.com/AgreementRequiredAssignerShape> a sh:NodeShape ;
  sh:property [
    sh:message "An Agreement rule must have one assigner." ;
    sh:path odrl:assigner ;
    sh:minCount 1
  ] .

<http://example.com/AgreementRequiredAssigneeShape> a sh:NodeShape ;
  sh:property [
    sh:message "An Agreement rule must have one assignee." ;
    sh:path odrl:assignee ;
    sh:minCount 1
  ] .

<http://example.com/RightOperandListShape> a sh:NodeShape ;
  sh:property [
    sh:message "Each value in rightOperand must be a literal, an IRI, or a RightOperand." ;
    sh:path ([
      sh:zeroOrMorePath rdf:rest
    ] rdf:first) ;
    sh:or ([
      sh:nodeKind sh:Literal
    ] [
      sh:nodeKind sh:IRI
    ] [
      sh:class odrl:RightOperand
    ])
  ] ;
  sh:node <http://example.com/RdfListShape> .

<http://example.com/RightOperandReferenceListShape> a sh:NodeShape ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:message "Each value in rightOperandReference must be an IRI." ;
    sh:path ([
      sh:zeroOrMorePath rdf:rest
    ] rdf:first)
  ] ;
  sh:node <http://example.com/RdfListShape> .

<http://example.com/ConstraintUnitShape> a sh:NodeShape ;
  sh:targetSubjectsOf odrl:unit ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:message "A Constraint unit should be an IRI." ;
    sh:path odrl:unit ;
    sh:severity sh:Warning
  ] .

<http://example.com/RdfListShape> a sh:NodeShape ;
  sh:property [
    sh:path [
      sh:zeroOrMorePath rdf:rest
    ] ;
    sh:node <http://example.com/RdfListNodeShape> ;
    sh:hasValue rdf:nil
  ] .

<http://example.com/AnyConstraintShape> a sh:NodeShape ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:node <http://example.com/ConstraintShape> .

<http://example.com/ConstraintListShape> a sh:NodeShape ;
  sh:property [
    sh:message "Each value in a logical constraint must be a Constraint." ;
    sh:path ([
      sh:zeroOrMorePath rdf:rest
    ] rdf:first) ;
    sh:node <http://example.com/ConstraintShape>
  ] ;
  sh:node <http://example.com/RdfListShape> .

<http://example.com/RdfListNodeShape> a sh:NodeShape ;
  sh:or ([
    sh:property [
      sh:path rdf:first ;
      sh:maxCount 0
    ], [
      sh:path rdf:rest ;
      sh:maxCount 0
    ] ;
    sh:hasValue rdf:nil
  ] [
    sh:property [
      sh:path rdf:first ;
      sh:maxCount 1 ;
      sh:minCount 1
    ], [
      sh:path rdf:rest ;
      sh:maxCount 1 ;
      sh:minCount 1
    ] ;
    sh:not [
      sh:hasValue rdf:nil
    ]
  ]) .

<http://example.com/RefinedActionValueShape> a sh:NodeShape ;
  sh:message "An action refinement must have one rdf:value." ;
  sh:or ([
    sh:nodeKind sh:IRI
  ] [
    sh:property [
      sh:path rdf:value ;
      sh:maxCount 1 ;
      sh:minCount 1
    ]
  ]) ;
  sh:targetObjectsOf odrl:action .

<http://example.com/ActionRefinementShape> a sh:NodeShape ;
  sh:property [
    sh:message "An action with refinement must have a valid refinement." ;
    sh:path odrl:refinement ;
    sh:or ([
      sh:node <http://example.com/ConstraintShape>
    ] [
      sh:node <http://example.com/LogicalConstraintShape>
    ])
  ] ;
  sh:targetObjectsOf odrl:action .

<http://example.com/AbsolutePositionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:absolutePosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:absolutePosition
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/AbsoluteSpatialPositionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:absoluteSpatialPosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:absoluteSpatialPosition
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/AbsoluteTemporalPositionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:absoluteTemporalPosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:absoluteTemporalPosition
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/AbsoluteSizeOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:absoluteSize is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:absoluteSize
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/CountOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:count is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:count
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/DateTimeOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:dateTime
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/DelayPeriodOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:delayPeriod must only be used with odrl:eq, odrl:gt or odrl:gteq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:delayPeriod
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/DeliveryChannelOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:deliveryChannel must only be used with odrl:eq, odrl:neq, odrl:isAllOf, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:deliveryChannel
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAllOf odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/ElapsedTimeOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:elapsedTime must only be used with odrl:eq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:elapsedTime
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/EventOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:event must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:event
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/FileFormatOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:fileFormat must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:fileFormat
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isA odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/IndustryOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:industry must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:industry
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isA odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/LanguageOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:language must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:language
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/MediaOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:media must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:media
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/MeteredTimeOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:meteredTime must only be used with odrl:eq, odrl:lt or odrl:lteq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:meteredTime
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:lt odrl:lteq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/PayAmountOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:payAmount must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:payAmount
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/PercentageOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:percentage must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:percentage
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/ProductOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:product must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:product
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isA odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/PurposeOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:purpose must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:purpose
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isA odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/RecipientOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:recipient must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:recipient
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isA odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/RelativePositionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:relativePosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:relativePosition
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/RelativeSpatialPositionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:relativeSpatialPosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:relativeSpatialPosition
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/RelativeTemporalPositionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:relativeTemporalPosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:relativeTemporalPosition
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/RelativeSizeOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:relativeSize must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:relativeSize
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/ResolutionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:resolution must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:resolution
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:gt odrl:gteq odrl:lt odrl:lteq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/SpatialOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:spatial must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:spatial
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/SpatialCoordinatesOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:spatialCoordinates must only be used with odrl:eq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:spatialCoordinates
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/SystemDeviceOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:systemDevice must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:systemDevice
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/TimeIntervalOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:timeInterval must only be used with odrl:eq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:timeInterval
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/UnitOfCountOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:unitOfCount must only be used with odrl:eq or odrl:neq." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:unitOfCount
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/VersionOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:version must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:version
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/VirtualLocationOperatorShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "odrl:virtualLocation must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:virtualLocation
    ]
  ] [
    sh:path odrl:operator ;
    sh:in (odrl:eq odrl:neq odrl:isAnyOf odrl:isNoneOf)
  ]) ;
  sh:severity sh:Violation .

<http://example.com/CountRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:count must be an xsd:integer, not negative and greather than 1." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:count
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/IntegerShape> ;
    sh:minInclusive 1
  ]) ;
  sh:severity sh:Violation .

<http://example.com/IntegerShape> a sh:NodeShape ;
  sh:or ([
    sh:datatype xsd:integer
  ] [
    sh:datatype xsd:long
  ] [
    sh:datatype xsd:int
  ] [
    sh:datatype xsd:short
  ] [
    sh:datatype xsd:byte
  ] [
    sh:datatype xsd:nonNegativeInteger
  ] [
    sh:datatype xsd:positiveInteger
  ] [
    sh:datatype xsd:unsignedLong
  ] [
    sh:datatype xsd:unsignedInt
  ] [
    sh:datatype xsd:unsignedShort
  ] [
    sh:datatype xsd:unsignedByte
  ] [
    sh:datatype xsd:nonPositiveInteger
  ] [
    sh:datatype xsd:negativeInteger
  ]) .

<http://example.com/DateTimeRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:dateTime
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DateTimeShape>
  ]) ;
  sh:severity sh:Violation .

<http://example.com/DateTimeShape> a sh:NodeShape ;
  sh:or ([
    sh:datatype xsd:date
  ] [
    sh:datatype xsd:dateTime
  ] [
    sh:datatype xsd:dateTimeStamp
  ]) .

<http://example.com/DelayPeriodRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:delayPeriod must be an xsd:duration." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:delayPeriod
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DurationShape>
  ]) ;
  sh:severity sh:Violation .

<http://example.com/DurationShape> a sh:NodeShape ;
  sh:or ([
    sh:datatype xsd:duration
  ] [
    sh:datatype xsd:dayTimeDuration
  ] [
    sh:datatype xsd:yearMonthDuration
  ]) .

<http://example.com/DeliveryChannelRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:deliveryChannel should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:deliveryChannel
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/StringShape> a sh:NodeShape ;
  sh:or ([
    sh:datatype xsd:string
  ] [
    sh:datatype xsd:normalizedString
  ] [
    sh:datatype xsd:token
  ] [
    sh:datatype xsd:language
  ] [
    sh:datatype xsd:Name
  ] [
    sh:datatype xsd:NCName
  ] [
    sh:datatype xsd:ENTITY
  ] [
    sh:datatype xsd:ID
  ] [
    sh:datatype xsd:IDREF
  ] [
    sh:datatype xsd:NMTOKEN
  ]) .

<http://example.com/IriOrStringListShape> a sh:NodeShape ;
  sh:property [
    sh:path ([
      sh:zeroOrMorePath rdf:rest
    ] rdf:first) ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ])
  ] ;
  sh:node <http://example.com/RdfListShape> .

<http://example.com/ElapsedTimeRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:elapsedTime must be an xsd:duration." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:elapsedTime
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DurationShape>
  ]) ;
  sh:severity sh:Violation .

<http://example.com/EventRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:event should be an IRI or a string." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:event
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/FileFormatRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:fileFormat should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:fileFormat
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/IndustryRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:industry should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:industry
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/LanguageRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:language should be a string or a list of strings." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:language
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/StringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/StringListShape> a sh:NodeShape ;
  sh:property [
    sh:path ([
      sh:zeroOrMorePath rdf:rest
    ] rdf:first) ;
    sh:node <http://example.com/StringShape>
  ] ;
  sh:node <http://example.com/RdfListShape> .

<http://example.com/MediaRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:media should be a string or a list of strings." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:media
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/StringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/MeteredTimeRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:meteredTime must be an xsd:duration." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:meteredTime
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DurationShape>
  ]) ;
  sh:severity sh:Violation .

<http://example.com/PayAmountRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:payAmount must be an xsd:decimal." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:payAmount
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DecimalShape>
  ]) ;
  sh:severity sh:Violation .

<http://example.com/DecimalShape> a sh:NodeShape ;
  sh:or ([
    sh:datatype xsd:decimal
  ] [
    sh:node <http://example.com/IntegerShape>
  ]) .

<http://example.com/PercentageRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:percentage must be an xsd:decimal from 0 to 100." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:percentage
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DecimalShape> ;
    sh:minInclusive 0 ;
    sh:maxInclusive 100
  ]) ;
  sh:severity sh:Violation .

<http://example.com/ProductRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:product should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:product
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/PurposeRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:purpose should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:purpose
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/RecipientRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:recipient should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:recipient
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/SpatialRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:spatial must be an IRI or a list of IRIs." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:spatial
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/IriListShape>
    ])
  ]) ;
  sh:severity sh:Violation .

<http://example.com/IriListShape> a sh:NodeShape ;
  sh:property [
    sh:nodeKind sh:IRI ;
    sh:path ([
      sh:zeroOrMorePath rdf:rest
    ] rdf:first)
  ] ;
  sh:node <http://example.com/RdfListShape> .

<http://example.com/SystemDeviceRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:systemDevice should be an IRI, a string, or a list of these." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:systemDevice
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:nodeKind sh:IRI
    ] [
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/IriOrStringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/TimeIntervalRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:timeInterval must be an xsd:duration." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:timeInterval
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/DurationShape>
  ]) ;
  sh:severity sh:Violation .

<http://example.com/UnitOfCountRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:unitOfCount should be a string." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:unitOfCount
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:node <http://example.com/StringShape>
  ]) ;
  sh:severity sh:Warning .

<http://example.com/VersionRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:version should be a string or a list of strings." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:version
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/StringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .

<http://example.com/VirtualLocationRightOperandShape> a sh:NodeShape ;
  sh:targetClass odrl:Constraint ;
  sh:targetSubjectsOf odrl:leftOperand ;
  sh:message "The rightOperand of odrl:virtualLocation should be a string or a list of strings." ;
  sh:or ([
    sh:not [
      sh:path odrl:leftOperand ;
      sh:hasValue odrl:virtualLocation
    ]
  ] [
    sh:path odrl:rightOperand ;
    sh:or ([
      sh:node <http://example.com/StringShape>
    ] [
      sh:node <http://example.com/StringListShape>
    ])
  ]) ;
  sh:severity sh:Warning .
`