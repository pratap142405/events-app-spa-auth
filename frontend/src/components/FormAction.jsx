import { redirect } from 'react-router-dom';

export async function action({request, params}) {
  const method = request.method;
  console.log(method);
  const data = await request.formData();

  const eventData = {
    title: data.get('title'),
    image: data.get('image'),
    date: data.get('date'),
    description: data.get('description'),
  }

  //console.log(eventData);

  let url = 'http://localhost:8080/events';

  if (method === 'PATCH'){
    const eventId = params.eventid;
    console.log(eventId);
    url = 'http://localhost:8080/events/' + eventId;
  }

  const response = await fetch(url, {
    method: method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  });

  if (response.status === 422){
    return response;
  }



  if (!response.ok) {
    throw new Response(JSON.stringify({ message: 'Could not save event.' }), { status: 500 });
  } 
  return redirect('/events');
}