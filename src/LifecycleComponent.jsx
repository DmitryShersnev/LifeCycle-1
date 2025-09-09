import { Component } from "react";

class LifecycleComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  shouldComponentUpdate(nextProps, nextState) {
    return nextState.count % 2 == 0;
  }
  componentDidMount() {
    console.log("Did Mount");
  }
  componentDidUpdate() {
    console.log(`Count: ${this.state.count}`);
  }
  componentWillUnmount() {
    console.log("Компонент удалён");
  }

  render() {
    return (
      <>
        <p>Count: {this.state.count} </p>
        <button
          onClick={() => this.setState((state) => ({ count: state.count + 1 }))}
        >
          Click
        </button>
      </>
    );
  }
}

export default LifecycleComponent;
