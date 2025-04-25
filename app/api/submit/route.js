export async function POST(request) {
    const { name, email, message } = await request.json();
    
    const formData = new FormData();
    formData.append('access_key', process.env.WEB3FORMS_KEY);
    formData.append('name', name);
    formData.append('email', email);
    formData.append('message', message);
  
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      return new Response(JSON.stringify({ success: true }), {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        }
      });
    }
  }