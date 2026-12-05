/**
 * Every image on the site is configured here.
 * To replace one: drop the new file in /public/images, change `src` and `alt`,
 * and set `placeholder: false`. Only use photos you own or are licensed to use.
 * Third-party photos are listed in ./credits.json (shown on /credits): keep it in step.
 */
export type SiteImage = { src: string; alt: string; placeholder: boolean; position?: string };

const photo = (file: string, alt: string, position?: string): SiteImage => ({ src: `/images/${file}.webp`, alt, position, placeholder: false });

export const images = {
  /** Client-supplied photo. Confirm usage rights before going live. */
  hero: photo("hero-athlete", "Muscular athlete carrying weight plates across a dimly lit gym floor"),
  about: photo("about-chalk", "Strength athlete with chalked hands preparing to lift", "50% 12%"),
  facilityFloor: photo("facility-floor", "Row of strength machines in a gym (representative photo)", "50% 65%"),
  facilityPlates: photo("facility-plates", "Weight plates stacked on a storage tree (representative photo)", "50% 35%"),
  motivationCurls: photo("motivation-curls", "Athlete performing seated dumbbell curls"),
  motivationRack: photo("motivation-rack", "Loaded barbell resting in a squat rack"),
  motivationProfile: photo("motivation-profile", "Side profile of a trained physique under dramatic lighting", "85% 50%"),
  cardTrainer: photo("card-trainer", "Gym staff and member choosing dumbbells from a rack", "50% 40%"),
  cardEquipment: photo("card-equipment", "Member training on a leg machine", "50% 40%"),
  cardClean: photo("card-clean", "Tidy open training floor with neatly stored accessories", "50% 60%"),
  cardCommunity: photo("card-community", "Group fitness session with members training together", "50% 30%"),
  cardAircon: photo("card-aircon", "Bright indoor gym floor lined with machines", "50% 45%"),
  facilityTrainer: photo("facility-trainer", "Person in a hoodie lifting a dumbbell", "50% 55%"),
  facilityClean: photo("facility-clean", "Athlete holding dumbbells on a clean gym floor", "50% 40%"),
  facilityAircon: photo("facility-aircon", "Treadmills in an indoor gym (representative photo)", "50% 40%"),
  facilityCommunity: photo("facility-community", "Member doing push-ups beside a loaded barbell", "50% 45%"),
  cta: photo("cta-squat", "Athlete squatting a heavily loaded barbell in a dark gym", "50% 40%"),
} satisfies Record<string, SiteImage>;

/** Gallery tiles. `layout` places each tile in the grid. */
export const gallery: (SiteImage & { layout: string })[] = [
  { ...photo("gallery-curl", "Athlete curling a dumbbell beside a long dumbbell rack", "30% 50%"), layout: "col-span-2 lg:row-span-2" },
  { ...photo("gallery-iron", "Pair of vintage iron dumbbells"), layout: "" },
  { ...photo("gallery-bike", "Member training on an exercise bike", "50% 30%"), layout: "lg:col-start-4 lg:row-start-1 lg:row-span-2" },
  { ...photo("gallery-green", "Close-up of a 20 kg dumbbell with green markings"), layout: "lg:col-start-3 lg:row-start-2" },
  { ...photo("gallery-cardio", "Cardio machines beside large windows"), layout: "lg:col-span-2" },
  { ...photo("gallery-shelf", "Dumbbells and kettlebells on a gym shelf", "50% 60%"), layout: "col-span-2" },
  { ...photo("gallery-deadlift", "Athlete setting up for a barbell deadlift"), layout: "" },
  { ...photo("gallery-cable", "Athlete training with a cable rope attachment"), layout: "" },
  { ...photo("gallery-grip", "Close-up of a hand gripping a hex dumbbell during a curl"), layout: "" },
  { ...photo("gallery-back", "Back view of an athlete curling a dumbbell"), layout: "" },
];

export const fallbackImage = "/images/placeholders/plate.svg";
