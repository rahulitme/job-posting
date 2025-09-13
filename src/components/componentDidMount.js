
import React from "react";

export default class ComponentDidMount extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            name: "aman",
        };
    }

    componentDidMount() {
        console.warn("this is my home");
    }

    render() {
        return (
            <div>
                <h1>
                    <button onClick={() => this.setState({ name: "aman" })}>clickme</button>
                </h1>
            </div>
        );
    }

}