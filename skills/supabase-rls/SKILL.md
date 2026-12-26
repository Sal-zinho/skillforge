---
name: supabase-rls
description: Configure Supabase with Row Level Security without leaking data and without locking up the app. Use when the user asks for a table in Supabase, login, per-user orders, an admin panel, or when data doesn't show up, an insert fails silently, or anyone can read everything.
license: MIT
---

# Supabase with RLS done right

A protected table, owners seeing only what's theirs, admins seeing everything, and no insert dying in silence.

## Non-negotiable rules

- RLS enabled on every table with user data. A table without RLS and with a public key is a database open to the internet.
- The `service_role` key never goes to the browser, never to the repository, never to chat. It bypasses RLS entirely. It exists only in a server environment variable.
- The public key (`anon` or publishable) can go to the front end, because what protects you is RLS, not the secrecy of the key.

## Step by step

1. Create the table with the owner in mind from the start: a `user_id uuid` column referencing `auth.users`, filled in by the server or defaulting to `auth.uid()`. Without an owner on the row, no policy can save you.
2. Enable RLS and create policies per operation, not one generic policy for everything:
   - `select`: the owner reads their own rows, `using (auth.uid() = user_id)`.
   - `insert`: the owner creates for themselves, `with check (auth.uid() = user_id)`.
   - `update` and `delete`: same, and only if the product really needs them.
3. Admin: a separate, explicit policy, for example checking the JWT email or an admins table. Don't allow general reads "temporarily" to make the panel work; that's how leaks happen.
4. Test with a real, logged-in user in the real app. Testing only in the SQL Editor is misleading: there you run as the database owner and RLS doesn't apply the same way.
5. A failing insert has to surface: capture the error from the call and show or log it. A silent insert is the classic "the order never reached the server" bug that takes days to find.

## Pitfalls

- **Social login without syncing the id.** Someone signing in with Google may not have `user_id` saved in the app's local state. Before writing, get the id from the current Supabase session, not from a field that might be empty. An insert aborted over an empty id, with no error on screen, is exactly this case.
- **Guests don't get saved.** If the rule is orders only for logged-in users, make that explicit in the interface. A guest order saved only on the device disappears when they switch phones, and support has nothing to look up.
- **Right policy, wrong table.** Checked the policy but the data doesn't show up? Check you're looking at the right project and table, and that the row was actually written. An empty table and RLS blocking look the same from the admin screen.
- **Updating a policy without testing both sides.** After touching RLS, test as the owner, as another user, and as admin. All three.

## Final checklist

- [ ] RLS enabled and per-operation policies created
- [ ] `service_role` only on the server, out of the code and out of git
- [ ] Real test as owner, another user, and admin
- [ ] Insert errors visible, never silent
