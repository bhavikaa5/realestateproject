create table public.enquiries (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz default now() not null,
 name text not null check(length(name) between 2 and 80),
 email text not null check(length(email)<=254),
 phone text not null,
 message text not null check(length(message) between 5 and 2000)
);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert on public.enquiries to service_role;

grant insert(name,email,phone,message) on public.enquiries to anon;
create policy server_enquiry_insert on public.enquiries
for insert to anon with check (
  encode(sha256(convert_to(
    current_setting('request.headers', true)::jsonb ->> 'x-enquiry-token',
    'UTF8')), 'hex') = 'REPLACE_WITH_SHA256_HEX'
);
