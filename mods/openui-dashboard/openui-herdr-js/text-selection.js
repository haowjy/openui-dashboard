// What the user has selected in a view's text, so the view can copy it from its
// own key handler. herdr's built-in copy answers only ctrl-c, and a mod can't
// trigger it.

let current = null;

export class TextSelection {
  constructor() {
    this.texts = new Map(); // text id -> its selected part, in page order
    this.renderedSince = false; // whether the view rendered since the last report
  }

  // Runs a view's render, during which selectable texts report here.
  collect(render) {
    const outer = current;
    current = this;
    this.renderedSince = true;
    try {
      return render();
    } finally {
      current = outer;
    }
  }

  // A drag across several texts reports each one's part, top to bottom, with no
  // render in between. So a part that arrives after a render starts a new
  // selection. The old one can't be relied on to report its end: a patch drops
  // it silently.
  report(id, selection) {
    if (selection && this.renderedSince) {
      this.texts.clear();
      this.renderedSince = false;
    }
    this.texts.delete(id);
    if (selection) this.texts.set(id, selection.text);
  }

  // Joined with a blank line, as herdr's ctrl-c does.
  text() {
    return [...this.texts.values()].join("\n\n");
  }
}

// Makes a TextView selectable and reports its selection to the view being rendered.
export function selectable(id, textView) {
  const owner = current;
  const el = textView.selectable(true);
  return owner ? el.on_selection_change((selection) => owner.report(id, selection)) : el;
}
