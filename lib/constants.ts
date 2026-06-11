export interface EventItem {
  title: string
  image: string
  slug: string
  location: string
  date: string
  time: string
}

export const events: EventItem[] = [
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "June 25-26, 2026",
    time: "9:00 AM - 6:00 PM",
  },
  {
    title: "GitHub Universe Hack Night",
    image: "/images/event2.png",
    slug: "github-universe-hack-night",
    location: "San Francisco, CA",
    date: "July 18, 2026",
    time: "5:30 PM - 11:00 PM",
  },
  {
    title: "TensorFlow Community Meetup",
    image: "/images/event3.png",
    slug: "tensorflow-community-meetup",
    location: "Bengaluru, India",
    date: "August 9, 2026",
    time: "6:30 PM - 9:30 PM",
  },
  {
    title: "Hack the North Warmup Sprint",
    image: "/images/event4.png",
    slug: "hack-the-north-warmup-sprint",
    location: "Waterloo, Canada",
    date: "August 22-23, 2026",
    time: "10:00 AM - 8:00 PM",
  },
  {
    title: "Cloud Native DevCon",
    image: "/images/event5.png",
    slug: "cloud-native-devcon",
    location: "Berlin, Germany",
    date: "September 14-15, 2026",
    time: "8:30 AM - 5:30 PM",
  },
  {
    title: "Frontend Festival Meetup",
    image: "/images/event6.png",
    slug: "frontend-festival-meetup",
    location: "Austin, TX",
    date: "October 3, 2026",
    time: "7:00 PM - 10:00 PM",
  },
]