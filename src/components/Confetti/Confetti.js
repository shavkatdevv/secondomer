// import React from 'react';
// import ReactCanvasConfetti from 'react-canvas-confetti';

// function randomInRange(min, max) {
//   return Math.random() * (max - min) + min;
// }

// const canvasStyles = {
//   position: 'fixed',
//   pointerEvents: 'none',
//   width: '100%',
//   height: '100%',
//   top: 0,
//   left: 0
// }

// export default class Fireworks extends React.Component {
//   constructor(props) {
//     super(props);
//     this.isAnimationEnabled = false;
//     this.animationInstance = null;
//     this.intervalId = null;
//   }

//   componentDidUpdate() {
//     this.startAnimation();
//   }

//   getAnimationSettings(originXA, originXB) {
//     return {
//       startVelocity: 30,
//       spread: 360,
//       ticks: 60,
//       zIndex: 0,
//       particleCount: 150,
//       origin: {
//         x: randomInRange(originXA, originXB),
//         y: Math.random() - 0.2
//       }
//     }
//   }

//   nextTickAnimation =()=> {
//     this.animationInstance && this.animationInstance(this.getAnimationSettings(0.1, 0.3));
//     this.animationInstance && this.animationInstance(this.getAnimationSettings(0.7, 0.9));
//   }

//   startAnimation() {
//     if (!this.isAnimationEnabled) {
//       this.isAnimationEnabled = true;
//       this.nextTickAnimation();
//       setTimeout(() => {
//         this.isAnimationEnabled = false;
//         this.animationInstance && this.animationInstance.reset();
//       }, 500)
//     }
//   }

//   componentWillUnmount() {
//     this.isAnimationEnabled = false;
//   }

//   getInstance = (instance) => {
//     this.animationInstance = instance
//   }

//   render() {
//     return (
//         <ReactCanvasConfetti refConfetti={this.getInstance} style={canvasStyles}/>
//     );
//   }
// }

import React, { Component } from "react";
import ReactCanvasConfetti from "react-canvas-confetti";

const canvasStyles = {
  position: "fixed",
  pointerEvents: "none",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0,
  zIndex: 9999,
};

class Confetti extends Component {
  animationInstance = null;
  isAnimationEnabled = false;

  componentDidUpdate(prevProps) {
    if (prevProps.trigger !== this.props.trigger) {
      this.startAnimation();
    }
  }

  getInstance = (instance) => {
    this.animationInstance = instance;
  };

  fire = () => {
    if (!this.animationInstance) return;

    this.animationInstance({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
    });
  };

  startAnimation = () => {
    if (this.isAnimationEnabled) return;

    this.isAnimationEnabled = true;
    this.fire();

    this.timeoutId = setTimeout(() => {
      this.isAnimationEnabled = false;
      this.animationInstance?.reset();
    }, 500);
  };

  componentWillUnmount() {
    clearTimeout(this.timeoutId);
  }

  render() {
    return (
      <ReactCanvasConfetti
        onInit={({ confetti }) => this.getInstance(confetti)}
        style={canvasStyles}
      />
    );
  }
}

export default Confetti;