// import "bootstrap/dist/css/bootstrap.min.css";
// import { Component } from "react";
// import './App.css';
// import Secondomer from "./components/Secondomer";

// class App extends Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       show: true,
//     }
//     console.log("App js constructor ishladi");
//   }

//   toggleShow(isShow) {
//     this.setState({ show: isShow});
//   }

//   render() {
//     console.log(this.state);
    
//     console.log("App js render ishladi");
    
//     return (
//       <div className="App">
//         <div className="container py-5 text-center">
//           <div className="mb-4">
//             <button className="btn btn-dark me-2" onClick={this.toggleShow(true)}>Show</button>
//             <button className="btn btn-dark" onClick={this.toggleShow(false)}>Hide</button>
//           </div>
//         {this.state.show && <Secondomer second={20} minute={0}></Secondomer> || ""}
//       </div>
//       </div>
//     )
//   }
// }

// export default App;


import "bootstrap/dist/css/bootstrap.min.css";
import { Component } from "react";
import "./App.css";
import Secondomer from "./components/Secondomer";

class App extends Component {
  state = {
    show: true,
  };

  toggleShow = (isShow) => {
    this.setState({ show: isShow });
  };

  render() {
    return (
      <div className="App">
        <div className="container py-5 text-center">
          <div className="mb-4">
            <button
              className="btn btn-dark me-2"
              onClick={() => this.toggleShow(true)}
            >
              Show
            </button>

            <button
              className="btn btn-dark"
              onClick={() => this.toggleShow(false)}
            >
              Hide
            </button>
          </div>

          {this.state.show && (
            <Secondomer minute={0} second={20} />
          )}
        </div>
      </div>
    );
  }
}

export default App;