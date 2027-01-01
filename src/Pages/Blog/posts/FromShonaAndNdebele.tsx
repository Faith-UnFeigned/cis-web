import { FEEDBACK_URL, HYMNALS_SOURCE_URL } from "../../../data/links";
import { RecordingRow, Screenshot } from "../Recording/Recording";
import { Reviews, type Review } from "../Reviews/Reviews";
import { SongLink } from "../SongLink/SongLink";
import { SupportCall } from "../SupportCall/SupportCall";

/** Word for word from Google Play and the App Store. Some are parts of longer reviews, and emojis are left out. */
const REVIEWS: Review[] = [
  {
    text: "Thank you so much to the developers of this app, and everyone who’s contributed to it’s existence. Your efforts uplift many, on a weekly basis.",
    store: "App Store",
    date: "June 2026",
  },
  { text: "My mother and I can now sing together. GBU", store: "Google Play", date: "February 2015" },
  {
    text: "We have been using the App for a number of years now as a family. We use both the Shona and English Hymnals which not only lifts us spiritually but also helps our daughter in learning Shona.",
    store: "App Store",
    date: "May 2023",
  },
  {
    text: "I like the local languages more especially TUMBUKA, my mother's LANGUAGE which I've never seen in other apps and I am seeing it for the first time in this app.",
    store: "Google Play",
    date: "May 2024",
  },
  {
    text: "It is such a joy when we sing this songs in Sesotho during our family altar.",
    store: "App Store",
    date: "December 2026",
  },
  {
    text: "when I am down and distracted, I open the hymns which comforts me. I love the app , it keeps me close to God",
    store: "Google Play",
    date: "July 2026",
  },
  {
    text: "This app is such a blessing esp to those of us who did not grow uo in the church its easy to just open the phone and get to the song.",
    store: "App Store",
    date: "January 2026",
  },
  {
    text: "All the songs I grew up knowing and heard my parents sang are right here in this App. Beautiful, pleasant and precious memories.",
    store: "Google Play",
    date: "February 2019",
  },
  {
    text: "It has most of the vintage missionary songs that rekindle my youthful worship.",
    store: "App Store",
    date: "January 2023",
  },
  {
    text: "this app is a full 5 stars now that it has xiTsonga!!! So happy I can sing in English, Xhosa & Tsonga whenever I want to",
    store: "Google Play",
    date: "July 2021",
  },
  {
    text: "I don’t have to switch between apps for different hymnals AND I can join in the praise in different languages.",
    store: "App Store",
    date: "November 2024",
  },
  {
    text: "I just joined the SDA church but now I can manage to sing the songs because of this app.",
    store: "Google Play",
    date: "February 2023",
  },
  {
    text: "Please, Please, also include Lozi , Bemba, so that it I can sing Lozi hymns with my grandma.",
    store: "Google Play",
    date: "November 2014",
  },
  {
    text: "Thank you for your positive response to our early request to add the Lozi language, we Adventists from Zambia and Namibia are very grateful.",
    store: "App Store",
    date: "December 2026",
  },
  {
    text: "I LOVE THIS APP. I AM LEARNING MALAWIAN AND SHONA. IT IS SOOOOOOOOOOO GOOOD TO BE LEARNING MY MUMS AND DADS LANGUAGES.",
    store: "Google Play",
    date: "November 2020",
  },
  {
    text: "Thanks for this app, it’s not easy to get Shona and Ndebele songs close at hand like this.",
    store: "App Store",
    date: "November 2022",
  },
  {
    text: "Thank you very much. I was looking for the Shona version. You have made my day.",
    store: "Google Play",
    date: "November 2014",
  },
  {
    text: "I have been using this for years. What an inspired project! May God bless you zvakapetwa",
    store: "App Store",
    date: "December 2025",
  },
];

export function FromShonaAndNdebele() {
  return (
    <>
      <p>
        “Young man, you are studying IT. Why don’t you make mobile apps for our local languages, Ndebele and Shona?”
      </p>
      <p>
        It was a Wednesday evening, after church. I was studying software development in Cape Town, and the question
        came from one of our elders. I didn’t know how to make a mobile app. I said I would look into it.
      </p>
      <p>Everything in this story began with that question.</p>
      <h2>I didn’t know how</h2>
      <p>
        I didn’t know how to make an Android app, so I went and learned. I was studying Java at the time, and that
        helped. I built something, and I figured out how to publish it on Google Play.
      </p>
      <p>
        I didn’t know where to find the lyrics, so I contacted the Seventh-day Adventist conference in Zimbabwe. They
        sent me a PowerPoint with the words in Shona and Ndebele.
      </p>
      <p>
        I didn’t know how to turn slides into something an app could understand. The one idea I had was simple, and
        slow: copy the words across by hand, hymn by hymn.
      </p>
      <h2>600 hymns, one night at a time</h2>
      <p>There were 300 hymns in Shona and 300 in Ndebele. Copy, paste, next hymn. Copy, paste, next hymn.</p>
      <p>
        I didn’t do it alone. My brothers, who I was living with, did it with me. So did my girlfriend Jackie, who is
        now my wife. We had many sleepless nights, and we kept going, one night at a time, until every hymn was in.
      </p>
      <h2>Terribly designed, and already loved</h2>
      <p>In 2013, Kristu MuNzwiyo and UKrestu Esihlabelelweni came out as two separate apps.</p>
      <RecordingRow>
        <Screenshot
          name="first-app-shona"
          alt="The first Kristu MuNzwiyo app: a large number pad with a green Go button"
          caption="Kristu MuNzwiyo, 2013"
          width={316}
          height={512}
        />
        <Screenshot
          name="first-app-ndebele"
          alt="The first UKrestu Esihlabelelweni app, with the same number pad and green Go button"
          caption="UKrestu Esihlabelelweni, 2013"
          width={322}
          height={512}
        />
      </RecordingRow>
      <p>
        As you can see, they were terribly designed. But people back in Zimbabwe wrote to me, again and again, to say
        how much they appreciated that something like this now existed.
      </p>
      <p>That is when the spark grew in me. I have not stopped working on this project since.</p>
      <h2>The week without electricity</h2>
      <p>
        One email has stayed with me. It came from someone in Zimbabwe. During their week of prayer there was no
        electricity. They kept worshipping anyway, every single day, because everyone had the app on their phone.
      </p>
      <p>Our sleepless nights had become someone’s week of worship.</p>
      <h2>Too many languages for one person</h2>
      <p>
        I was living in South Africa, and people asked for their languages too. So the two apps grew into one, for many
        languages: Christ in Song. Then the requests came from Malawi, from Botswana, and from other countries across
        Africa.
      </p>
      <p>
        It was too much for one person. There was no way I could understand and proofread all these languages. So I{" "}
        <a href={HYMNALS_SOURCE_URL}>opened the hymnals to everyone</a>, and people brought the hymns of their own
        languages. Two hymnals became 27.
      </p>
      <h2>Thank you to the volunteers</h2>
      <p>
        I could never have done this alone. To everyone who has shared lyrics, proofread them or sent a correction over
        the years: thank you. Because of you, people can open the app and sing in their own language.
      </p>
      <Reviews reviews={REVIEWS} />
      <h2>Doors I didn’t expect</h2>
      <p>
        In 2014 I showed the app to the CEO of a company in Cape Town. I had no work experience. What I had was a
        terribly designed app with 50,000 downloads. He saw potential, and I got my very first job as an Android
        developer.
      </p>
      <p>
        God has continued to open doors from there. I have worked on world-class projects, moved to Canada and then to
        the US, and today I am an Android developer at a large tech company. But what I enjoy most, and what fulfills me
        most, is still this project.
      </p>
      <blockquote>
        <p>
          “Whatsoever thy hand findeth to do, do it with thy might; for there is no work, nor device, nor knowledge, nor
          wisdom, in the grave, whither thou goest.”
        </p>
        <cite>Ecclesiastes 9:10, KJV</cite>
      </blockquote>
      <p>
        I pray that I can continue to be faithful in using the talents God has given me for His service, because He has
        been faithful in my life ever since that conversation after church.
      </p>
      <p>Tinashe</p>
      <SupportCall
        title="Help keep the hymns free"
        text="Your support helps me keep building the apps, so more people can sing in the language closest to their heart."
      />
      <SongLink hymnalKey="shona" title="Kristu MuNzwiyo" details="Shona, 300 hymns" />
      <SongLink hymnalKey="ndebele" title="UKrestu Esihlabelelweni" details="Ndebele/IsiZulu, 300 hymns" />
      <p>
        Is your hymnal missing, or is there a mistake in it? Tell us on the <a href={FEEDBACK_URL}>feedback board</a>.
      </p>
    </>
  );
}
