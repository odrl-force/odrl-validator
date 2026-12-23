### Constraint compatibility

| Left operand | Allowed operators | Operator severity | Right operand | Right operand severity |
|---|---|---|---|---|
| `odrl:absolutePosition` | eq, neq, lt, lteq, gt, gteq (R45) | Violation | Not checked | - |
| `odrl:absoluteSize` | eq, neq, lt, lteq, gt, gteq (R48) | Violation | Not checked | - |
| `odrl:absoluteSpatialPosition` | eq, neq, lt, lteq, gt, gteq (R46) | Violation | Not checked | - |
| `odrl:absoluteTemporalPosition` | eq, neq, lt, lteq, gt, gteq (R47) | Violation | Not checked | - |
| `odrl:count` | eq, neq, lt, lteq, gt, gteq (R49) | Violation | a positive xsd:integer (1 or more) (R50) | Violation |
| `odrl:dateTime` | eq, neq, lt, lteq, gt, gteq (R51) | Violation | xsd:date or xsd:dateTime (R52) | Violation |
| `odrl:delayPeriod` | eq, gt, gteq (R53) | Violation | an xsd:duration (R54) | Violation |
| `odrl:deliveryChannel` | eq, neq, isAllOf, isAnyOf, isNoneOf (R55) | Violation | an IRI, a string, or a list of these (R56) | Warning |
| `odrl:elapsedTime` | eq, lt, lteq, neq (R57) | Violation | an xsd:duration (R58) | Violation |
| `odrl:event` | eq, neq, lt, lteq, gt, gteq (R59) | Violation | an IRI or a string (R60) | Warning |
| `odrl:fileFormat` | eq, neq, isA, isAnyOf, isNoneOf (R61) | Violation | an IRI or a string (R62) | Warning |
| `odrl:industry` | eq, neq, isA, isAnyOf, isNoneOf (R63) | Violation | an IRI or a string (R64) | Warning |
| `odrl:language` | eq, neq, isAnyOf, isNoneOf (R65) | Violation | a string (R66) | Warning |
| `odrl:media` | eq, neq, isAnyOf, isNoneOf (R67) | Violation | a string (R68) | Warning |
| `odrl:meteredTime` | eq, lt, lteq (R69) | Violation | an xsd:duration (R70) | Violation |
| `odrl:payAmount` | eq, neq, lt, lteq, gt, gteq (R71) | Violation | an xsd:decimal (R72) | Violation |
| `odrl:percentage` | eq, neq, lt, lteq, gt, gteq (R73) | Violation | an xsd:decimal between 0 and 100 (R74) | Violation |
| `odrl:product` | eq, neq, isA, isAnyOf, isNoneOf (R75) | Violation | an IRI or a string (R76) | Warning |
| `odrl:purpose` | eq, neq, isA, isAnyOf, isNoneOf (R77) | Violation | an IRI or a string (R78) | Warning |
| `odrl:recipient` | eq, neq, isA, isAnyOf, isNoneOf (R79) | Violation | an IRI or a string (R80) | Warning |
| `odrl:relativePosition` | eq, neq, lt, lteq, gt, gteq (R81) | Violation | Not checked | - |
| `odrl:relativeSize` | eq, neq, lt, lteq, gt, gteq (R84) | Violation | Not checked | - |
| `odrl:relativeSpatialPosition` | eq, neq, lt, lteq, gt, gteq (R82) | Violation | Not checked | - |
| `odrl:relativeTemporalPosition` | eq, neq, lt, lteq, gt, gteq (R83) | Violation | Not checked | - |
| `odrl:resolution` | eq, neq, lt, lteq, gt, gteq (R85) | Violation | Not checked | - |
| `odrl:spatial` | eq, neq, isAnyOf, isNoneOf (R86) | Violation | an IRI or a list of IRIs (R87) | Violation |
| `odrl:spatialCoordinates` | eq, neq (R88) | Violation | Not checked | - |
| `odrl:systemDevice` | eq, neq, isAnyOf, isNoneOf (R89) | Violation | an IRI or a string (R90) | Warning |
| `odrl:timeInterval` | eq (R91) | Violation | an xsd:duration (R92) | Violation |
| `odrl:unitOfCount` | eq, neq (R93) | Violation | a string (R94) | Warning |
| `odrl:version` | eq, neq, isAnyOf, isNoneOf (R95) | Violation | a string (R96) | Warning |
| `odrl:virtualLocation` | eq, neq, isAnyOf, isNoneOf (R97) | Violation | a string (R98) | Warning |
