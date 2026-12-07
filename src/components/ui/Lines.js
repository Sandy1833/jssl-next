import { Fragment } from 'react';

// Renders a string with "\n" as <br /> line breaks.
export default function Lines({ text }) {
  const parts = text.split('\n');
  return parts.map((line, i) => (
    <Fragment key={i}>
      {line}
      {i < parts.length - 1 && <br />}
    </Fragment>
  ));
}
