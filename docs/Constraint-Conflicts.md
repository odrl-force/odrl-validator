### Constraint conflicts

| Constraints | Conflict when |
|---|---|
| eq + eq | the two values are different |
| eq + neq | the two values are the same |
| lt + gt | the lt value is not greater than the gt value |
| lt + gteq | the lt value is not greater than the gteq value |
| lteq + gt | the lteq value is not greater than the gt value |
| lteq + gteq | the lteq value is lower than the gteq value |
| eq + lt | the eq value is not lower than the lt value |
| eq + lteq | the eq value is greater than the lteq value |
| eq + gt | the eq value is not greater than the gt value |
| eq + gteq | the eq value is lower than the gteq value |
