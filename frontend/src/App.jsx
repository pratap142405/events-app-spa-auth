import { createBrowserRouter } from "react-router";
import {RouterProvider } from "react-router-dom";
import HomePage from "./pages/Home";
import EventsPage from "./pages/Events";
import { loader as eventsLoader } from "./pages/loaders";
import NewEventPage  from "./pages/NewEvent";
import EventDetailPage, {loader as eventDetailLoader, action as deleteEventAction} from "./pages/EventDetail";
import EditEventPage from "./pages/EditEvent"; 
import RootLayout from "./pages/Root";
import EventsRootLayout from "./pages/EventsRoot";
import ErrorPage from "./pages/Error";
import {action as manipulateEventAction} from './components/FormAction';
import NewsletterPage, { action as newsletterAction } from './pages/NewsLetter';
import AuthenticationPage, { action as authAction } from "./pages/Authentication";
import { action as logoutAction } from './pages/Logout';
import { checkAuthLoader, tokenLoader as isToken } from './util/auth';




const router = createBrowserRouter([
  {path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    id: 'root',
    loader: isToken,
     children: [
     {index: true, element: <HomePage />},
     {path: "events",
      element: <EventsRootLayout />, 
      children:[
      {index: true,
       element: <EventsPage />,
       loader: eventsLoader,
      },
      {path: ":eventid",
       id: 'event-detail',
       loader: eventDetailLoader, 
       children: [
        {index: true, element: <EventDetailPage />, action: deleteEventAction, },
        {path: "edit",
          element: <EditEventPage />, 
          action: manipulateEventAction,
          loader: checkAuthLoader,
         },
       ]
        },
          
      {path: "new",
        element: <NewEventPage />, 
        action: manipulateEventAction, 
        loader: checkAuthLoader,},
      
    ]},
    {
      path: 'auth',
      element: <AuthenticationPage />,
      action: authAction,
    },
    {
      path: 'newsletter',
      element: <NewsletterPage />,
      action: newsletterAction,
    },
    {
      path: 'logout',
      action: logoutAction,
    },
    
  ],},
]);


function App() {
  

  return (
    <RouterProvider router={router} />
  )
}

export default App;
