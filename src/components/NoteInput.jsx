import React from "react";

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // TODO [Basic] kelola nilai title dan body
      title: "",
      body: "",
      errorMessage: "", // State tambahan untuk pesan error
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    // TODO [Basic] update state & [Skilled] batasi judul maksimal 50 karakter
    const limit = 50;
    const value = event.target.value.slice(0, limit); // Perbaikan syntax
    this.setState({ title: value });
  }

  onBodyChangeEventHandler(event) {
    // TODO [Basic] update state body
    this.setState({ body: event.target.value, errorMessage: "" });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    // TODO [Advanced] tolak submit ketika body kurang dari 10 karakter
    if (this.state.body.length < 10) {
      this.setState({ errorMessage: "Isi catatan minimal 10 karakter!" });
      return;
    }

    // TODO [Basic] panggil props.addNote lalu reset form. (Perbaikan typo addNotes -> addNote)
    this.props.addNote({ title: this.state.title, body: this.state.body });
    this.setState({ title: "", body: "", errorMessage: "" });
  }

  render() {
    // TODO [Skilled] hitung sisa karakter
    const remainingChars = 50 - this.state.title.length;
    // Tampilkan peringatan warna merah saat sisa karakter < 10
    const charLimitClass = remainingChars < 10 ? "note-input__title__char-limit danger" : "note-input__title__char-limit";

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* TODO [Advanced] tampilkan pesan error */}
        {this.state.errorMessage && (
          <p className="note-input__feedback--error" style={{ color: "red" }}>
            {this.state.errorMessage}
          </p>
        )}

        <form onSubmit={this.onSubmitEventHandler} data-testid="note-input-form">
          {/* TODO [Skilled] tampilkan sisa karakter secara dinamis */}
          <p className={charLimitClass} data-testid="note-input-title-remaining">
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;