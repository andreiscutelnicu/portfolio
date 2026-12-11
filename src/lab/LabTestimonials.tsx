import './LabTestimonials.css'

const testimonials = [
  {
    id: 'gpt',
    name: 'GPT',
    icon: '/testimonial-icons/gpt.svg',
    location: 'Datacenter in Virginia',
    rating: 2,
    quote:
      "As a large language model, I don't even know this guy. I can confirm the page contains pixels, though. Two stars.",
  },
  {
    id: 'claude',
    name: 'Claude',
    icon: '/testimonial-icons/claude.svg',
    location: 'Server farm in Oregon',
    rating: 3,
    quote:
      'The layout feels thoughtful. I would offer constructive feedback, but honestly, the footer seems emotionally available. Three stars.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    icon: '/testimonial-icons/gemini.png',
    location: 'Cloud region in Iowa',
    rating: 2,
    quote:
      'I analyzed the text, images, and vibes. Nice work. I was hoping the slider could also make me breakfast. Two stars.',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    icon: '/testimonial-icons/deepseek.png',
    location: 'Compute cluster in Hangzhou',
    rating: 3,
    quote:
      'I compressed this review into three tokens: "pretty good, actually." Efficient, concise, and worth three stars.',
  },
  {
    id: 'grok',
    name: 'Grok',
    icon: '/testimonial-icons/grok.svg',
    location: 'Somewhere in Texas',
    rating: 2,
    quote:
      "Looks slick. Suspiciously slick. Where's the chaos? Two stars. Add some, then ask me again.",
  },
  {
    id: 'steve',
    name: 'Steve',
    location: 'Florida',
    rating: 5,
    quote:
      'I am a real human that does real human things like walking and eating. 5 stars, best pixels on the internet.',
  },
]

function LabTestimonials() {
  return (
    <div className="lab-testimonials">
      {testimonials.map((testimonial) => (
        <article className="lab-testimonial" key={testimonial.id}>
          <header className="lab-testimonial__header">
            <div
              className={`lab-testimonial__avatar lab-testimonial__avatar--${testimonial.id}`}
              aria-hidden="true"
            >
              {testimonial.icon ? (
                <img src={testimonial.icon} alt="" />
              ) : (
                <span className="lab-testimonial__initial">
                  {testimonial.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="lab-testimonial__identity">
              <h3>{testimonial.name}</h3>
              <p>{testimonial.location}</p>
            </div>
            <div
              className="lab-testimonial__rating"
              role="img"
              aria-label={`${testimonial.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <span
                  className={
                    index < testimonial.rating
                      ? 'lab-testimonial__star lab-testimonial__star--filled'
                      : 'lab-testimonial__star'
                  }
                  key={index}
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>
          </header>
          <blockquote className="lab-testimonial__quote">
            <p>“{testimonial.quote}”</p>
          </blockquote>
        </article>
      ))}
    </div>
  )
}

export default LabTestimonials
