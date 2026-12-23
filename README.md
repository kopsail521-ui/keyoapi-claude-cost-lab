# Claude API cost by billing group

[Open calculator](https://kopsail521-ui.github.io/keyoapi-claude-cost-lab/) · [中文版](https://kopsail521-ui.github.io/keyoapi-claude-cost-lab/#zh) · [Download ZIP](https://github.com/kopsail521-ui/keyoapi-claude-cost-lab/archive/refs/heads/main.zip)

Use this offline tool to compare **KeyoAPI gateway estimates** for ten Claude model IDs across four billing groups. Select a model to see how its price changes by group, then compare all ten models within the group on your key. Your actual billing group stays unchanged.

No key, sign-in, live model request or external JavaScript is needed. You can also extract the ZIP and open `index.html` locally. Inputs stay in memory in the browser.

## Why the same usage can cost different amounts

Take `claude-sonnet-5-6` with 1,000 requests, 2,000 input tokens and 500 output tokens each. That gives 2 million input tokens and half a million output tokens. On the default group, the estimate is **2 × $0.88235 + 0.5 × $4.41175 = $3.970575**.

| Billing group | Factor | Estimated total in USD |
| --- | ---: | ---: |
| default | 1 | 3.970575 |
| Claude-Code-2 | 1.666686 | 6.617702 |
| Claude-Code-3 | 2.5500085 | 10.125000 |
| AWS-Bedrock-2 | — | Unlisted for this ID |

These are separate scenarios. Check the group assigned to your key before budgeting. Changing a selector here never changes the group on your key. The figures are modelled examples, with no paid requests or account access.

## Check a debit

1. Copy the exact model ID and key group from your own usage record.
2. Set **One request** and enter the total input and output token counts from that record. For an entire batch with the same rates, you can also enter batch totals with the request count set to one.
3. Optionally type the actual USD debit. A positive difference means your bill exceeded the estimate. Changing the workload clears this field. Check cached tokens, discounts, other fees, rounding and the rate effective at the time.
4. Export a CSV to compare all 40 combinations. The actual debit field stays out of the export.

The [example CSV](example.csv) has 29 priced rows. Eight combinations need a rate check and three are unlisted. Their price fields are empty. Never count these as free or sum mutually exclusive alternatives. Identical token counts do not imply equivalent model output.

## How the snapshot works

Checked **2026-12-23**. This static snapshot uses USD per million tokens and KeyoAPI's public group factors. Standard Claude IDs use recharge balance. Check the [current KeyoAPI Claude rates](https://www.keyoapi.xyz/claude-api-pricing?utm_source=github&utm_medium=community&utm_campaign=claude_group_cost&utm_content=readme) before making requests.

- [Public catalog](https://www.keyoapi.xyz/api/pricing) gives the enabled groups and model ratios.
- [Group rate list](https://www.keyoapi.xyz/brand/calculator-group-rates.json) identifies groups for which a tiered listing can be priced with a group factor. All other tiered entries need confirmation.
- [KeyoAPI calculator](https://www.keyoapi.xyz/cost-calculator) and [calculation logic](https://www.keyoapi.xyz/brand/cost-calculator.js) provide the unit conversion. The base input rate is twice the model ratio. Multiply it by the completion ratio for the base output rate. Multiply each base rate by the group factor once.
- [Snapshot](rates.json) holds the inputs and availability flags. Calculations round the two adjusted rates to 12 significant digits before applying token counts. The display can round further. No cache adjustments, special discounts, extra charges or settlement rounding are assumed.

## Verify offline

Run `node test.cjs` with Node.js 18 or later. The tests check the embedded snapshot, all model/group combinations, example amounts, input handling and CSV output. For a rate update, refresh both `rates.json` and the matching JSON block in `index.html`, review the worked numbers and tests, then regenerate the CSV with `node test.cjs --write-example`.

Published by KeyoAPI. [MIT license](LICENSE).
