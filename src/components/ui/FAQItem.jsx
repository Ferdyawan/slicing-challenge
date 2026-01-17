function FAQItem({ question, answer, open }) {
  return (
    <details className="faq__item" open={open}>
      <summary className="faq__question">{question}</summary>
      <div className="faq__answer">{answer}</div>
    </details>
  );
}

export default FAQItem;
