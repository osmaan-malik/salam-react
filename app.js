const parentElement = React.createElement(
    "div", 
    {  id :"parent"  },
        React.createElement(
            "div", 
            {  id :"child"  },
            [
                React.createElement("h1", {id :"heading"}, "Hello World from react"),
                React.createElement("h2", {id :"heading2"}, "Hello World from react")
            ]
        ),
    
);
console.log(parentElement)
const root = ReactDOM.createRoot(document.getElementById("main"));
root.render(parentElement);
