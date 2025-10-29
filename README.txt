Book Finder App

This is a small React project that lets you search for books using the Open Library API.
It also checks if you’re online or offline and shows messages accordingly.


Files & Components

1. App.js**
Main file of the project.

 Handles the search feature.
 Connects everything together (SearchBar, Results, etc.).
 Checks internet connection using `useNetworkStatus`.
 Shows loading, error, and offline messages.


2. useNetworkStatus.js**
This is a custom hook.

 It checks if your internet is ON or OFF.
 Returns `true` or `false` depending on your connection.
 Used in `App.js` to show messages when offline.


3. SearchBar.js**
This is the search input part.

 Has a text box and a search button.
 Whatever you type goes into `query`.
 On clicking “Search”, it calls the `handleSearch()` function from `App.js`.


4. Results.js**
This handles the list of books.

 It takes `results` as props.
 If there are no results, it shows “No books found”.
 Otherwise, it loops through all books and shows each one using `ResultCard`.


5. ResultCard.js**
This shows single book details.

 Displays **title**, **author name**, and **first publish year**.
 If no author or year is found, it shows “Unknown” or “N/A”.


6. App.css**
Used for styling the whole app.
You can change colors, padding, and layout here.

