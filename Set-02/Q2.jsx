import React, { Component } from "react";

// Functional component
function ContactList({ contacts }) {
  return (
    <div>
      <h3>Contact List</h3>
      {contacts.map((c, i) => (
        <p key={i}>{c.name} - {c.phone}</p>
      ))}
    </div>
  );
}

// Class component
class ContactForm extends Component {
  state = { name: "", phone: "" };

  handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone } = this.state;
    if (!name || !phone) return;
    this.props.addContact({ name, phone });
    this.setState({ name: "", phone: "" });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Add Contact</h3>
        <input placeholder="Name"
          value={this.state.name}
          onChange={e => this.setState({ name: e.target.value })} />
        <input placeholder="Phone"
          value={this.state.phone}
          onChange={e => this.setState({ phone: e.target.value })} />
        <button>Add</button>
      </form>
    );
  }
}

export default class App extends Component {
  state = { contacts: [] };

  addContact = (contact) => {
    this.setState({
      contacts: [...this.state.contacts, contact]
    });
  };

  render() {
    return (
      <div>
        <h2>Contact Manager</h2>
        <ContactForm addContact={this.addContact} />
        <ContactList contacts={this.state.contacts} />
      </div>
    );
  }
}
