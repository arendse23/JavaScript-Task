// TODO: Store the API's base URL in a constant
const url = " https://matthew-dean-brown.github.io/lifechoices_api/"

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(url)
 .then(function(res){
       return res.json()
 })
 .then(function(data){
     console.log(data.books)
});

// // TODO: Rewrite the same request as an async function using async/await
async function fetchUrl() {
    let res = await fetch(" https://matthew-dean-brown.github.io/lifechoices_api/")
    let data = await res.json()
    console.log(data.books);
}
fetchUrl();

// TODO: Fetch a single book by its id and log its title and year using a template literal
let targetId = 1;
fetch(url)
  .then((response) => response.json())
  .then((data) => {
    const book = data.books.find((item) => item.id === targetId);
      console.log(` ${book.id} (${book.title}) (${book.year})`);
    }
)

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
let tagetId = 1;
let testId= 999;
fetch(url)
.then(function(response){
    if (!response.ok){
        throw new Error(`HTTP ERROR: ${response.status}`);
    }
    return response.json();
})
.then(function(data){
    let book = data.books.find(function(b){
        return b.id === testId;
    })
    if(!book){
        throw new Error(`Book with id ${testId} is not found`);
    }
    console.log(book.title, book.year);
    
})
.catch(function(error) {
    console.log("TEST FAILED AS IT SHOULD", error.message);
    
})

// TODO: Fetch the authors and the members at the same time using Promise.all()
const authorsUrl = "https://matthew-dean-brown.github.io/lifechoices_api/"
const membersUrl = "https://matthew-dean-brown.github.io/lifechoices_api/"

async function getAuthorsandMembers() {
    try {
        let [authorsResponse, membersResponse] = await Promise.all([
            fetch(authorsUrl),
            fetch(membersUrl)
        ]);

         if (!authorsResponse.ok) {
             throw new Error(`Authors HTTP ERROR: ${authorsResponse.status}`);
         }
         if (!membersResponse.ok) {
             throw new Error(`Members HTTP ERROR: ${membersResponse.status}`);
         }

         let [authorsData, membersData] = await Promise.all([
             authorsResponse.json(),
             membersResponse.json()
         ]);

         console.log(authorsData.authors);
         console.log(membersData.members);
     } catch (error) {
         console.log("TEST FAILED", error.message);
    }
}

getAuthorsandMembers();