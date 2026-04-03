-- Seed categories
insert into public.categories (name, icon, description) values
  ('WEB OPS', 'Globe', 'Web exploitation and application security challenges'),
  ('PWNABLE', 'Terminal', 'Binary exploitation and reverse engineering'),
  ('CRYPTOGRAPHY', 'Lock', 'Encryption, decryption, and cryptographic analysis'),
  ('FORENSICS', 'Search', 'Digital forensics and data recovery'),
  ('HARDWARE', 'Cpu', 'Hardware hacking and embedded systems'),
  ('MISC', 'Puzzle', 'Miscellaneous challenges and puzzles')
on conflict (name) do nothing;

-- Seed challenges
insert into public.challenges (title, description, category_id, difficulty, points, flag, hint, hint_cost) values
  (
    'Shadow Injector',
    'Exploit a Server-side SQL injection in a Shadow banking system. Bypass filtering and extract credentials.',
    (select id from public.categories where name = 'WEB OPS'),
    'medium',
    500,
    'LF{sql_1nj3ct10n_m4st3r}',
    'Try using UNION-based injection with comment bypasses',
    50
  ),
  (
    'Bypass-X',
    'Identify a logic flaw in the authentication endpoints of the Flux API. Use it to bypass access controls.',
    (select id from public.categories where name = 'CRYPTOGRAPHY'),
    'easy',
    250,
    'LF{byp4ss_4uth_fl4w}',
    'Check for JWT token manipulation vulnerabilities',
    25
  ),
  (
    'Protocol Zero',
    'Analyze captured network traffic to uncover hidden command and control communications.',
    (select id from public.categories where name = 'FORENSICS'),
    'hard',
    1000,
    'LF{pr0t0c0l_4n4lys1s}',
    'Look for DNS tunneling patterns in the PCAP',
    100
  ),
  (
    'Cookie Monster',
    'Manipulate JWT payloads to escalate privileges from user to admin.',
    (select id from public.categories where name = 'WEB OPS'),
    'easy',
    100,
    'LF{c00k13_m0nst3r_jwt}',
    'Check if the signature is properly verified',
    10
  ),
  (
    'The Goliath Breach',
    'Multi-stage operation requiring DNS tunneling and manual memory corruption to bypass kernel-level protections.',
    (select id from public.categories where name = 'PWNABLE'),
    'insane',
    750,
    'LF{g0l14th_br34ch_pwn3d}',
    'Start with the heap overflow in the network handler',
    75
  ),
  (
    'Project Zero-Sum',
    'Decode the encrypted intel found in a compromised File Workstation to recover shredded assets.',
    (select id from public.categories where name = 'FORENSICS'),
    'medium',
    400,
    'LF{z3r0_sum_d3c0d3d}',
    'The encryption uses a simple XOR with a repeating key',
    40
  ),
  (
    'Redacted Proxy',
    'Discover what is hidden behind the anonymizing network layer.',
    (select id from public.categories where name = 'MISC'),
    'easy',
    150,
    'LF{pr0xy_r3v34l3d}',
    'Try different HTTP methods on the proxy endpoint',
    15
  ),
  (
    'Binary Storm',
    'Reverse engineer a stripped binary to find the hidden functionality.',
    (select id from public.categories where name = 'PWNABLE'),
    'hard',
    650,
    'LF{b1n4ry_st0rm_r3v}',
    'The binary uses anti-debugging techniques. Patch them first.',
    65
  )
on conflict do nothing;
