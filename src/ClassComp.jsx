import React from "react"

export default class ClassComp extends React.Component {

    constructor() {
        super();
        this.state = {
            count : 0,
        }
    }

    increment = (v) => {
        this.setState((prevState) => {
            return{
                count: prevState.count + 1,
            }
        })
    }

    decrement = (v) => {
        this.setState((prevState) => {
            return {
                count: prevState.count - 1,
            }
        })
    }

    render() {
        return (
            <div style={{margin: "20px"}}>
                <h1>Counter App</h1>
                <div>
                    <h4>Count: {this.state.count}</h4>
                    <button onClick={this.increment}>Increment</button>
                    <button onClick={this.decrement}>Decrement</button>
                </div>

            </div>
        )
    }
}