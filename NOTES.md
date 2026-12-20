# Notes

Small scratchpad for my personal thoughts while working on this.

**Entry 1**

Refreshing on OOP again because since React ditched Class components it's been only FP for many many years - fun times. This resource is great https://valand.dev/systemic-ts

**Entry 2**

Adding a CLAUDE.md to limit the LLM's suggestions

**Entry 3**

Taking the explicit decision based on the specs and existing legacy code that categories are determined by the prefix in the name e.g. `Conjured`, `Sulfuras` and `Backstage passes` are defined in the spec, but their names are longer.

To make the system more robust, a conversion from plain `string` to a defined type is needed.

**Entry 4**

Did not know about approval testing, since i never had to work on such legacy codebases before. Always been mostly about making sure the existing tests were solid. Good to know

**Entry 4**

Conjured items are a modifier on top of the categories, they can apply to any type.

**Entry 5**

Decided to settle for a handler-first approach to apply each change to items for now, since the current state does not call for anything more complex.

However, one could envision changing the handlers to just returning "diffs" - that dont account for modifiers.

Then, a central location would "apply" the change, taking into account the modifiers and limits. This will be most useful when there are many modifiers that need to be applied in multiple handlers.

**Entry 6**

For fun lets get the coverage to 100%

**Entry 7**

Started some async/await and workers exercise on branch feat/async. Didn't have time to finish
