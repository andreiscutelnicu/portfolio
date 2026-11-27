import { labImages } from './labImages.ts'
import './LabArticles.css'

const articles = [
  {
    date: '27 MAR',
    dateTime: '2026-03-27',
    title: 'City Lights in New York',
    subtitle: 'The city that never sleeps.',
    description:
      'A study of glowing windows, late-night streets, and the fleeting colors that make a city feel alive.',
    posted: '6 mins ago',
    comments: 39,
  },
  {
    date: '14 APR',
    dateTime: '2026-04-14',
    title: 'A Study in Light',
    subtitle: 'Finding beauty in the in-between.',
    description:
      'Soft shadows and shifting light transform everyday spaces into something quietly cinematic.',
    posted: '1 day ago',
    comments: 24,
  },
  {
    date: '08 MAY',
    dateTime: '2026-05-08',
    title: 'The Shape of Movement',
    subtitle: 'Captured between moments.',
    description:
      'A visual series exploring gesture, fabric, and the energy that lives just beyond a still frame.',
    posted: '3 days ago',
    comments: 18,
  },
  {
    date: '19 MAY',
    dateTime: '2026-05-19',
    title: 'Color After the Rain',
    subtitle: 'A brighter way of seeing.',
    description:
      'Reflections, saturated tones, and unexpected details turn a familiar walk into a new perspective.',
    posted: '1 week ago',
    comments: 42,
  },
  {
    date: '02 JUN',
    dateTime: '2026-06-02',
    title: 'Portraits in Motion',
    subtitle: 'Character, caught in a glance.',
    description:
      'Unposed moments reveal the small expressions and movements that make each portrait distinct.',
    posted: '2 weeks ago',
    comments: 31,
  },
  {
    date: '16 JUN',
    dateTime: '2026-06-16',
    title: 'A Quiet Kind of Energy',
    subtitle: 'Less noise, more feeling.',
    description:
      'Minimal compositions make room for texture, shape, and the subtle emotion in a single frame.',
    posted: '3 weeks ago',
    comments: 16,
  },
  {
    date: '04 JUL',
    dateTime: '2026-07-04',
    title: 'The Everyday Edit',
    subtitle: 'Ordinary things, considered.',
    description:
      'A collection of visual notes on familiar places, honest materials, and useful little details.',
    posted: '1 month ago',
    comments: 27,
  },
  {
    date: '21 JUL',
    dateTime: '2026-07-21',
    title: 'Between Two Worlds',
    subtitle: 'Where the city meets the studio.',
    description:
      'Contrasting environments create a playful backdrop for new silhouettes and spontaneous ideas.',
    posted: '1 month ago',
    comments: 35,
  },
  {
    date: '09 AUG',
    dateTime: '2026-08-09',
    title: 'Notes on the Weekend',
    subtitle: 'A little room to wander.',
    description:
      'An open-ended journal of slow mornings, new places, and the images worth bringing home.',
    posted: '2 months ago',
    comments: 12,
  },
]

function LabArticles() {
  return (
    <div className="lab-articles">
      {articles.map((article, index) => {
        const [day, month] = article.date.split(' ')

        return (
          <article className="lab-article-card" key={article.title}>
            <div className="lab-article-card__image">
              <img
                src={labImages[index]}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <time
                className="lab-article-card__date"
                dateTime={article.dateTime}
                aria-label={article.date}
              >
                <span>{day}</span>
                <span>{month}</span>
              </time>
              <span className="lab-article-card__category">PHOTOS</span>
            </div>
            <div className="lab-article-card__body">
              <h3>{article.title}</h3>
              <p className="lab-article-card__subtitle">{article.subtitle}</p>
              <p className="lab-article-card__description">
                {article.description}
              </p>
              <div className="lab-article-card__meta">
                <span>
                  <svg aria-hidden="true" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="6" />
                    <path d="M8 4.5V8l2.5 1.5" />
                  </svg>
                  {article.posted}
                </span>
                <span>
                  <svg aria-hidden="true" viewBox="0 0 16 16">
                    <path d="M2 3.5h12v8H7l-3.5 2v-2H2z" />
                  </svg>
                  {article.comments} comments
                </span>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default LabArticles
