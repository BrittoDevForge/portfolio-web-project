

async function test() {
  try {
    const loginRes = await fetch('http://localhost:5001/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'projects' })
    });
    const { token } = await loginRes.json();
    console.log('Login token:', token ? 'success' : 'fail');

    const res = await fetch('http://localhost:5001/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        name: 'Britto Raj',
        role: 'Backend Engineer',
        bio: 'Bio',
        currentBuilding: 'Test App',
        location: 'Earth',
        openToWork: true,
        email: 'test@email.com',
        github: 'http',
        linkedin: 'http',
        resume: 'https://docs.google.com'
      })
    });
    console.log('POST /api/profile status:', res.status);
    const data = await res.text();
    console.log('Response:', data);
  } catch(e) {
    console.error(e);
  }
}
test();
