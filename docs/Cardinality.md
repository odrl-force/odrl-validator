### Cardinalities for atomic policies

| Class | Property | Cardinality | Type | Level |
|---|---|---|---|---|
| **Policy** | `uid` | 1 | IRI | MUST |
| Policy | `permission` / `prohibition` / `obligation` | ≥1 (across the three) | Rule | MUST |
| Policy | `profile` | 0..n | IRI | MAY (MUST if non-Core terms are used) |
| Policy | `inheritFrom` | 0..n | IRI | MAY |
| Policy | `conflict` | 0..1 | ConflictTerm | MAY (default `invalid`) |
| **Offer** | `assigner` | 1 | Party | MUST |
| **Agreement** | `assigner` | 1 | Party | MUST |
| Agreement | `assignee` | 1 | Party | MUST |
| **Asset** | `uid` | 0..1 | IRI | SHOULD |
| Asset | `partOf` | 0..n | AssetCollection | MAY |
| **AssetCollection** | `source` | 0..1 | IRI | MAY |
| AssetCollection | `refinement` | 0..n | Constraint | MAY |
| **Party** | `uid` | 0..1 | IRI | SHOULD |
| Party | `partOf` | 0..n | PartyCollection | MAY |
| **PartyCollection** | `source` | 0..1 | IRI | MAY |
| PartyCollection | `refinement` | 0..n | Constraint | MAY |
| **Action** | `refinement` | 0..n | Constraint | MAY |
| Action | `includedIn` | 1 (except `use` / `transfer`) | Action | MUST |
| Action | `implies` | 0..n | Action | MAY |
| **Constraint** | `uid` | 0..1 | IRI | MAY |
| Constraint | `leftOperand` | 1 | LeftOperand | MUST |
| Constraint | `operator` | 1 | Operator | MUST |
| Constraint | `rightOperand` XOR `rightOperandReference` | 1 (one or the other, never both) | literal / IRI / RightOperand (or list, for set operators) | MUST |
| Constraint | `dataType` | 0..1 | datatype | MAY |
| Constraint | `unit` | 0..1 | IRI | MAY |
| Constraint | `status` | 0..1 | value | MAY |
| **LogicalConstraint** | `uid` | 0..1 | IRI | MAY |
| LogicalConstraint | `operand` | 1 (list) | list of Constraint | MUST |
| **Rule** | `action` | 1 | Action | MUST |
| Rule | `relation` (sub-property) | 0..1 | Asset | MAY |
| Rule | `function` (sub-property) | 0..n | Party | MAY |
| Rule | `failure` (sub-property) | 0..n | Rule | MAY |
| Rule | `constraint` | 0..n | Constraint / LogicalConstraint | MAY |
| Rule | `uid` | 0..1 | IRI | MAY |
| **Permission** | `target` | 1 | Asset | MUST |
| Permission | `assigner` | 0..1 | Party | MAY |
| Permission | `assignee` | 0..1 | Party | MAY |
| Permission | `duty` | 0..n | Duty | MAY |
| **Prohibition** | `target` | 1 | Asset | MUST |
| Prohibition | `assigner` | 0..1 | Party | MAY |
| Prohibition | `assignee` | 0..1 | Party | MAY |
| Prohibition | `remedy` | 0..n | Duty | MAY |
| **Duty** | `target` | 0..1 | Asset | MAY |
| Duty | `assigner` | 0..1 | Party | MAY |
| Duty | `assignee` | 0..1 | Party | MAY |
| Duty | `consequence` | 0..n | Duty | MAY (only if referenced by `duty` / `obligation`) |
