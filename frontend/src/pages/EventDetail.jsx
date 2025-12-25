// import { useParams } from "react-router";--hook used to get the params of dynamic routing

import { useRouteLoaderData, redirect } from "react-router-dom";
import EventItem from "../components/EventItem";

import { getAuthToken } from '../util/auth';


export default function EventDetailPage() {
  const data = useRouteLoaderData("event-detail");
  return (
    <EventItem event={data.event} />
  );
}

export async function loader({request, params}) {
  const id = params.eventid;

 

  const response = await fetch('http://localhost:8080/events/' + id);

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: 'Could not fetch event details.' }), { status: 500 });
  } else {
    return await response.json();
  }
}

export async function action({request, params}){
  const eventId = params.eventid;

  const token = getAuthToken();
  const response = await fetch('http://localhost:8080/events/' + eventId, {
    method: request.method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    }
  });
  if (!response.ok) {
    throw new Response(JSON.stringify({ message: 'Could not delete event.' }), { status: 500 });
  }
  return redirect('/events');
}