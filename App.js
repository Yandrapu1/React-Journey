  // const heading = React.createElement(
  //   "h1",
  //   {id:"headtitle", xyz:"abc"},"Hello world from React");

  //   const root = ReactDOM.createRoot(document.getElementById("root"));
  //   root.render(heading)

  const parent = React.createElement( "div", {id:"parent"} ,
  [  React.createElement("div", {id:"child1"},
      [React.createElement("h1",{}, " yo this is h1 tag "),
        React.createElement("h2",{}, " yo this is h1 tag ")]
     ),  React.createElement("div", {id:"child2"},
      [React.createElement("h1",{}, " yo this is h1 tag "),
        React.createElement("h2",{}, " yo this is h1 tag ")]
     )]
  );

  console.log(parent);

  const root = ReactDOM.createRoot(document.getElementById("root"));

  root.render(parent)