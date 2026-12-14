// Real Google reviews of KASCAR AUTOMOTIVE, copied word for word from the Google listing.
// Only add reviews that are actually on Google. Every review there is 5★ (5.0 from 11 reviews).
export type Review = { name: string; text?: string; note?: string; guide?: boolean; tag?: string };

export const reviews: Review[] = [
  { name: "Dipak Patel", tag: "Reasonable price", text: "I visited the studio for coating on my New Safari car & they explained me regarding different coatings in detailed. Highly recommend for any type of detailing work." },
  { name: "Mohmed Shaan", tag: "Great price", text: "I came for black PPF and the car is totally transformed and looking like brand new" },
  { name: "Patel Rudra", text: "10H graphin coating apply on my car such fantastic services by kascar automotive" },
  { name: "DEEPAK LABANA", guide: true, text: "Thank you Kaushik bhai and team for giving me the best service possible" },
  { name: "Pratham Jain", guide: true, text: "Best detailing in vadodra 👍" },
  { name: "Kamalesh Parmar", text: "Best coating and ppf studio kascar automotive" },
  { name: "Akshay Rathwa", text: "Very good work brother, do visit here.. ❤️🫶🏻", note: "Translated from Hindi by Google" },
  { name: "Ravi Kumar", text: "Best studio in vadodara" },
  { name: "Arjun Luhar", tag: "Great price", text: "Good service" },
  // star rating only, no written review
  { name: "Roshan Savlani" },
  { name: "Vishal Balwani", guide: true },
];
