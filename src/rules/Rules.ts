export const RULES: string = `@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix log:  <http://www.w3.org/2000/10/swap/log#> .
@prefix detection: <https://w3id.org/force/detection#> .
@prefix math: <http://www.w3.org/2000/10/swap/math#> .
@prefix string: <http://www.w3.org/2000/10/swap/string#> .
@prefix int: <urn:odrl-validator:internal#> .

##################################################################
# Detecting deontic conflict at rule-level and constraint-level  #
# Identifying constraints conflict based on operators.           #
# Total n3 rules: 31 rules                                       #
##################################################################

#########################################################
#     Deontic conflict detection Duty vs Prohibition    #
#########################################################

# deontic conflict: a prohibition and duty 
{
    ?policy odrl:obligation ?duty ; odrl:prohibition ?prohibition .

    ?prohibition a odrl:Prohibition ;
        odrl:target   ?target ; odrl:assignee ?assignee ; odrl:action   ?action .

    ?duty a odrl:Duty ;
        odrl:target   ?target ; odrl:assignee ?assignee ; odrl:action   ?action .
  
    ?inconsistency log:notIncludes { ?duty int:disjoint ?prohibition } .
    # generate a skolem IRI based on the duty
    (?duty ?prohibition) log:skolem ?conflict .
}
=>
{
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?duty ;
        detection:reason "This duty can never be fulfilled because a prohibition has the same assignee, target and action, and their constraints allow them to apply at the same time" .
}.

# deontic conflict: a prohibition and duty inside a permission
{
    ?policy odrl:permission ?permission ; odrl:prohibition ?prohibition .
    ?permission odrl:duty ?duty .

    ?prohibition a odrl:Prohibition ;
        odrl:target   ?target ; odrl:assignee ?assignee ; odrl:action   ?action .

    ?duty a odrl:Duty ;
        odrl:target   ?target ; odrl:assignee ?assignee ; odrl:action   ?action .
  
    ?inconsistency log:notIncludes { ?duty int:disjoint ?prohibition } .
    # generate a skolem IRI based on the duty
    (?duty ?prohibition) log:skolem ?conflict .
}
=>
{
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?duty ;
        detection:reason "The permission can never be exercised because its duty is prohibited for the same assignee, target and action, and their constraints allow them to apply at the same time" .
}.

###############################################################
#     Deontic conflict detection Permission vs Prohibition    #
###############################################################

# a permission and a prohibition without policy strategy

{
    ?policy odrl:permission ?permission ; odrl:prohibition ?prohibition .
    ?permission a odrl:Permission ;
       odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?prohibition a odrl:Prohibition ;
       odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?inconsistency log:notIncludes { ?permission int:disjoint ?prohibition } .
    ?search log:notIncludes { ?policy odrl:conflict ?strategy } .
    (?permission ?prohibition) log:skolem ?conflict .
}
=>
{
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?permission ;
        detection:reason "The permission and prohibition have the same assignee, target and action, and their constraints allow them to apply at the same time. The policy has no conflict strategy, so by default (odrl:invalid) the whole policy is void" .
}.

# a permission and a prohibition with policy strategy = invalid

{
    ?policy odrl:conflict odrl:invalid ; odrl:permission ?permission ; odrl:prohibition ?prohibition .
    ?permission a odrl:Permission ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .
        
    ?prohibition a odrl:Prohibition ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .
    
    ?inconsistency log:notIncludes { ?permission int:disjoint ?prohibition } .
    (?permission ?prohibition) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?permission ;
        detection:reason "The permission and prohibition have the same assignee, target and action, and their constraints allow them to apply at the same time. The conflict strategy is odrl:invalid, so the whole policy is void" .
}.

# a permission and a prohibition with policy strategy = perm

{
    ?policy odrl:conflict odrl:perm ; odrl:permission ?permission ; odrl:prohibition ?prohibition .
    ?permission a odrl:Permission ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?prohibition a odrl:Prohibition ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?inconsistency log:notIncludes { ?permission int:disjoint ?prohibition } .
    (?permission ?prohibition) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?permission ;
        detection:reason "The permission and prohibition have the same assignee, target and action, and their constraints allow them to apply at the same time. The conflict strategy is odrl:perm, so the permission takes precedence" .
}.

# a permission and a prohibition with policy strategy = prohibit

{
    ?policy odrl:conflict odrl:prohibit ; odrl:permission ?permission ; odrl:prohibition ?prohibition .
    ?permission a odrl:Permission ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?prohibition a odrl:Prohibition ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?inconsistency log:notIncludes { ?permission int:disjoint ?prohibition } .
    (?permission ?prohibition) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?permission ;
        detection:reason "The permission and prohibition have the same assignee, target and action, and their constraints allow them to apply at the same time. The conflict strategy is odrl:prohibit, so the prohibition takes precedence" .
}.

# a permission and a prohibition with a conflict strategy from a profile not perm, prohibit or invalid

{
    ?policy odrl:conflict ?strategy ; odrl:permission ?permission ; odrl:prohibition ?prohibition .
    ?strategy log:notEqualTo odrl:perm .
    ?strategy log:notEqualTo odrl:prohibit .
    ?strategy log:notEqualTo odrl:invalid .

    ?permission a odrl:Permission ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?prohibition a odrl:Prohibition ;
        odrl:assignee ?party ; odrl:target ?asset ; odrl:action ?action .

    ?inconsistency log:notIncludes { ?permission int:disjoint ?prohibition } .
    ?strategy log:uri ?strategyIri .
    ("The permission and prohibition have the same assignee, target and action, and their constraints allow them to apply at the same time. The conflict is resolved by the profile conflict strategy " ?strategyIri) string:concatenation ?message .
    (?permission ?prohibition) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:DeonticConflict ;
        detection:rules ?prohibition , ?permission ;
        detection:reason ?message .
}.


#################################################
#   Constraints conflict detection eq and neq   #
#################################################

# Constraints conflict detection eq + eq text comparative (only IRIs)
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?ro1 .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?ro2 .    

    ?ro1 log:rawType log:Other .
    ?ro2 log:rawType log:Other .
    ?ro1 log:notEqualTo ?ro2 .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ; #TODO: fix later, should not be rules but rather constraints
        detection:reason "A rule with constraints with the same left operand and the equals operator can never be satisfied if the right operands differ" .
}.


# Constraints conflict detection eq + eq compared by value (numbers/dates)
# only lessThan: every pair is checked in both orders, so a < b catches 7/5 as well as 5/7
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?ro1 .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?ro2 .    

    ?ro1 math:lessThan ?ro2 .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with constraints with the same left operand and the equals operator can never be satisfied if the right operands differ" .
}.


# Constraints conflict detection eq + neq (IRIs, strings, ...), directly conflict, not need to be checked
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?ro .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:neq ; odrl:rightOperand ?ro .

    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an eq and a neq constraint on the same left operand and the same value can never be satisfied" .
}.

# Constraints conflict detection eq + neq with the same value (numbers/dates)
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?ro1 .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:neq ; odrl:rightOperand ?ro2 .

    ?ro1 math:equalTo ?ro2 .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an eq and a neq constraint on the same left operand and the same value can never be satisfied" .
}.

############################################################
#   Constraints conflict detection lt + gt + lteq + gteq   #
############################################################

# Constraints conflict detection lt + gt. x < max and x > min is impossible when max <= min
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:lt ; odrl:rightOperand ?max .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:gt ; odrl:rightOperand ?min .

    ?max math:notGreaterThan ?min .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an lt and a gt constraint on the same left operand can never be satisfied if the lt value is not greater than the gt value" .
}.

# Similar before lt + gteq. x < max and x >= min is impossible when max <= min
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:lt ; odrl:rightOperand ?max .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:gteq ; odrl:rightOperand ?min .

    ?max math:notGreaterThan ?min .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an lt and a gteq constraint on the same left operand can never be satisfied if the lt value is not greater than the gteq value" .
}.


# Similar before lteq + gt. x <= max and x > min is impossible when max <= min
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:lteq ; odrl:rightOperand ?max .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:gt ; odrl:rightOperand ?min .

    ?max math:notGreaterThan ?min .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an lteq and a gt constraint on the same left operand can never be satisfied if the lteq value is not greater than the gt value" .
}.

# Similar before lteq + gteq. x <= max and x >= min is impossible when max < min
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:lteq ; odrl:rightOperand ?max .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:gteq ; odrl:rightOperand ?min .

    ?max math:lessThan ?min .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an lteq and a gteq constraint on the same left operand can never be satisfied if the lteq value is lower than the gteq value" .
}.


##################################################################
#   Constraints conflict detection eq vs lt + gt + lteq + gteq   #
##################################################################

# Constraints conflict detection eq + lt. x = value and x < max is impossible when value >= max
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?value .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:lt ; odrl:rightOperand ?max .

    ?value math:notLessThan ?max .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an eq and an lt constraint on the same left operand can never be satisfied if the eq value is not lower than the lt value" .
}.

# Similar previous eq + lteq. x = value and x <= max is impossible when value > max
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?value .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:lteq ; odrl:rightOperand ?max .

    ?value math:greaterThan ?max .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an eq and an lteq constraint on the same left operand can never be satisfied if the eq value is greater than the lteq value" .
}.

# Mirror operation eq + gt. x = value and x > min is impossible when value <= min
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?value .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:gt ; odrl:rightOperand ?min .

    ?value math:notGreaterThan ?min .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an eq and a gt constraint on the same left operand can never be satisfied if the eq value is not greater than the gt value" .
}.


# Similar previous eq + gteq. x = value and x >= min is impossible when value < min
{
    ?rule odrl:constraint ?constraint1, ?constraint2 .
    ?constraint1 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:eq ; odrl:rightOperand ?value .

    ?constraint2 a odrl:Constraint ;
        odrl:leftOperand ?lo; odrl:operator odrl:gteq ; odrl:rightOperand ?min .

    ?value math:lessThan ?min .
    (?rule ?lo) log:skolem ?conflict .
} => {
    ?conflict a detection:Conflict, detection:ConstraintConflict ;
        detection:rules ?constraint2 , ?constraint1 ;
        detection:reason "A rule with an eq and a gteq constraint on the same left operand can never be satisfied if the eq value is lower than the gteq value" .
}.


##################################################################
#   Constraints conflict between deontic inconsistency rules     #
##################################################################

# Rules that never apply at the same time -> eq + eq with two different IRIs
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?ro1 .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?ro2 .
    ?ro1 log:rawType log:Other .
    ?ro2 log:rawType log:Other .
    ?ro1 log:notEqualTo ?ro2 .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + eq with two different numbers/dates
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?ro1 .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?ro2 .
    ?ro1 math:lessThan ?ro2 .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + neq with exactly the same value
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?ro .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:neq ; odrl:rightOperand ?ro .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + neq with the same value (numbers/dates)
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?ro1 .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:neq ; odrl:rightOperand ?ro2 .
    ?ro1 math:equalTo ?ro2 .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> lt + gt, when max <= min
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:lt ; odrl:rightOperand ?max .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:gt ; odrl:rightOperand ?min .
    ?max math:notGreaterThan ?min .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> lt + gteq, when max <= min
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:lt ; odrl:rightOperand ?max .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:gteq ; odrl:rightOperand ?min .
    ?max math:notGreaterThan ?min .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> lteq + gt, when max <= min
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:lteq ; odrl:rightOperand ?max .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:gt ; odrl:rightOperand ?min .
    ?max math:notGreaterThan ?min .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> lteq + gteq, when max < min
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:lteq ; odrl:rightOperand ?max .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:gteq ; odrl:rightOperand ?min .
    ?max math:lessThan ?min .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + lt, when value >= max
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?value .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:lt ; odrl:rightOperand ?max .
    ?value math:notLessThan ?max .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + lteq, when value > max
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?value .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:lteq ; odrl:rightOperand ?max .
    ?value math:greaterThan ?max .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + gt, when value <= min
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?value .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:gt ; odrl:rightOperand ?min .
    ?value math:notGreaterThan ?min .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

# Rules that never apply at the same time -> eq + gteq, when value < min
{
    ?rule1 odrl:constraint ?constraint1 .
    ?rule2 odrl:constraint ?constraint2 .
    ?rule1 log:notEqualTo ?rule2 .
    ?constraint1 odrl:leftOperand ?lo ; odrl:operator odrl:eq ; odrl:rightOperand ?value .
    ?constraint2 odrl:leftOperand ?lo ; odrl:operator odrl:gteq ; odrl:rightOperand ?min .
    ?value math:lessThan ?min .
} => {
    ?rule1 int:disjoint ?rule2 .
    ?rule2 int:disjoint ?rule1 .
}.

`;