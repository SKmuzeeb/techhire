type TestimonialProps = {
  quote: string;
  person: string;
  role: string;
};

export function Testimonial({
  quote,
  person,
  role,
}: TestimonialProps) {
  return (
    <blockquote className="testimonial">
      <p>“{quote}”</p>
      <footer>
        <strong>{person}</strong>
        <span>{role}</span>
      </footer>
    </blockquote>
  );
}
