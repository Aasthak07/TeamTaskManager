async function test() {
  const email = `test_${Date.now()}@test.com`;
  const password = 'mypassword123';

  try {
    console.log('1. Signing up...');
    const signupRes = await fetch('http://localhost:5000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email,
        password,
        role: 'Member'
      })
    });
    const signupData = await signupRes.json();
    if (!signupRes.ok) throw new Error(signupData.error);
    console.log('Signup successful:', signupData.user.email);

    console.log('2. Logging in...');
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password
      })
    });
    const loginData = await loginRes.json();
    if (!loginRes.ok) throw new Error(loginData.error);
    console.log('Login successful:', loginData.user.email);
    
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
