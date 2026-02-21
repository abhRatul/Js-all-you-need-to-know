// | Keyword | Scope    | Re-declare  | Re-assign   | Hoisted           | Use Case          |
// | ------- | -------- | ----------  | ---------   | ----------------- | ----------------- |
// | `var`   | Function | ✅ Yes      | ✅ Yes     | ✅ Yes (undefined) | পুরনো কোডে        |
// | `let`   | Block    | ❌ No       | ✅ Yes     | ⚠️ Yes (TDZ)      | সাধারণ variable   |
// | `const` | Block    | ❌ No       | ❌ No      | ⚠️ Yes (TDZ)      | স্থায়ী মানের জন্য |
