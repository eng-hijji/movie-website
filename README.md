# Movie Website

A movie discovery and streaming web application built with Next.js and Tailwind CSS.
i will use the TMDB api for the movies






# Architecture
I divided the app to server and client components
the nav bar was shared in the layout so it doesn't mount and remount and it's mostly server side
the hero section was also a server side mostly too as data is the same and no interactivity needed just for the filter and search parts as i merged them in the hero 
the search and filter are the needed interactivity for the main page so they need state and contrlling 
so i made the change in the search adn filters be reflected in the url search params this is because i want the user to be able to come back to the latest filters he applies
and i didn't want to pass state from client to server
so the movies grid is a server side and it's wrapped in suspense 
so each time the url changes i send them i verify them on the server and if valid i apply them 
if not valid then i apply the default
I don't have a backend but I have a feature where users can save the movies to a watchlist 
so the watchlist is a client side because it has the interactivity where users need to click it to add and mark as saved 
for storing the watchlist i used the localstorage
where i had it in a context 
but doing that caused me some hydration errors which heppened because what the server knows and what the client knows like the server doesn't have access to local storage so i had t make sure the server rendered and the hydration had completed before i use the local storage data
so i had another global statge for making sure the hydration had completed which was in the useEffect because it's the ;ast thing that rendered 



anothet major thing was that the tmdb api throw some errors which were caused because of server crashes on any server error
so bviously i applied an error page which worked but sometimes the user clicks the back to the main page but didn't work that was because the server hadn't recoved yed so i added a timer where it needs to 
spend 400 ms so the app itself retries other wise it thrws an error



last thing chaching
so cahing needs to be used carefully

so the main thing that i cached was the movie page 
because the data in it didn't change




