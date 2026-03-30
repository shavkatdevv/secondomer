// import { Component } from "react";
// import "./Secondomer.css";
// import Confetti from "../Confetti";

// class Secondomer extends Component {
//     constructor(props) {
//         super(props)

//         this.state = {
//             second: props.minute || 0,
//             minute: props.second || 0,
//         };
//         console.log("Secondomer js constructor ishladi");
//     }
//     componentWillMount() {
//         console.log("Secondomer js componentWillMount  ishladi");
//     }
//     componentDidMount() {
//         console.log("Secondomer js componentDidMount  ishladi");

//       this.interval = setInterval(() => {
//             console.log("%cinterval ishladi", "color:green");
            
//             this.setState((state) => {
//                 return {
//                     second: state.second + 1,
//                 };
//             });
//         }, 1000);
//     }

//     componentWillUnmount (){
//         console.log("Component o'limi yaqin");
        
//         this.interval && clearInterval(this.interval)
//     }

//     getNormalTime = (n) => (n < 10 ? "0" + n : n);
//     render() {
//         console.log("Secondomer js render ishladi");
//         return <div>
//             <h1 className="display-1 fw-bold">
//                 {this.getNormalTime(this.state.second)}:
//                 {this.getNormalTime(this.state.minute)}
//             </h1>
//             <Confetti update={this.state.second}></Confetti>
//         </div>
//     }
// }

// export default Secondomer;

import { Component } from "react";
import "./Secondomer.css";
import Confetti from "../Confetti";

class Secondomer extends Component {
  constructor(props) {
    super(props);

    this.state = {
      minute: props.minute || 0,
      second: props.second || 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((state) => {
        let { minute, second } = state;

        second++;

        if (second === 60) {
          second = 0;
          minute++;
        }

        return { minute, second };
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  getNormalTime = (n) => (n < 10 ? "0" + n : n);

  render() {
    const totalTime = this.state.minute * 60 + this.state.second;

    return (
      <div>
        <h1 className="display-1 fw-bold">
          {this.getNormalTime(this.state.minute)}:
          {this.getNormalTime(this.state.second)}
        </h1>

        {/* Confetti DOIM render bo‘ladi */}
        <Confetti trigger={totalTime} />
      </div>
    );
  }
}

export default Secondomer;