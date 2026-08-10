export interface BlogPost {
  id: string;
  title: string;
  category: 'Training' | 'Health' | 'Preparation' | 'Stories';
  excerpt: string;
  content: string; // HTML-safe body text
  author: string;
  date: string;
  readTime: string;
  colorTheme: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "post-dog-prep",
    title: "Essential Tips for First-Time Dog Owners",
    category: "Preparation",
    excerpt: "Bringing home a new dog is an exciting milestone! Here is a guide on how to prepare your home, set schedules, and build a lasting bond with your new canine companion.",
    author: "Dr. Sarah Jenkins, DVM",
    date: "July 24, 2026",
    readTime: "5 min read",
    colorTheme: "#FFE8D6",
    content: `
      <p>Welcoming a dog into your home is one of the most rewarding experiences you can have, but it also comes with significant responsibility. To ensure a smooth transition, proper preparation is key.</p>
      
      <h3>1. Dog-Proofing Your Home</h3>
      <p>Before your dog arrives, secure any hazards. Keep electrical cords tucked away, store household cleaning supplies in locked cabinets, and remove toxic plants (like lilies, azaleas, and mistletoe) from your house and yard. Ensure trash cans have secure lids, as dogs are notorious for scavenging.</p>
      
      <h3>2. Essential Gear Checklist</h3>
      <p>Make sure you have the basics ready before day one:</p>
      <ul>
        <li>A sturdy collar and leash with an ID tag containing your contact number.</li>
        <li>High-quality dog food recommended for their age and size.</li>
        <li>Stainless steel or ceramic food and water bowls.</li>
        <li>A comfortable bed and a crate for crate training.</li>
        <li>Safe chew toys to keep them occupied and protect your furniture.</li>
      </ul>
      
      <h3>3. Establishing a Routine</h3>
      <p>Dogs thrive on predictability. Establish a schedule for feeding, bathroom breaks, and walks, and stick to it as closely as possible. If multiple family members are involved, agree on rules and verbal cues to avoid confusing the dog (e.g., deciding whether the dog is allowed on the couch, and choosing between "sit" or "down").</p>
      
      <h3>4. The First Few Weeks</h3>
      <p>Give your dog space and time to adjust. Some dogs may be shy or anxious in a new environment. Use positive reinforcement (treats, praise) to reward good behavior. Schedule a visit with a local veterinarian within the first week to get a general check-up and establish a vaccination schedule.</p>
    `
  },
  {
    id: "post-cat-body-language",
    title: "Understanding Cat Body Language: Deciphering the Clues",
    category: "Training",
    excerpt: "Cats are subtle communicators. Learn how to read their ears, eyes, tail, and posture to understand if they are happy, anxious, or ready to play.",
    author: "Elena Rostov, Feline Behaviorist",
    date: "August 2, 2026",
    readTime: "4 min read",
    colorTheme: "#D4EFDF",
    content: `
      <p>Cats have a reputation for being mysterious, but they are constantly communicating their feelings through their posture, ears, eyes, and tails. Learning to read these signals can greatly improve your bond and prevent misunderstandings.</p>
      
      <h3>1. The Tail Tells the Story</h3>
      <p>A cat's tail is an excellent indicator of their mood:</p>
      <ul>
        <li><strong>High and straight:</strong> Happy, confident, and approachable. A slight curve at the tip (like a question mark) means they are ready to interact.</li>
        <li><strong>Puffed up or arched:</strong> Terrified or angry. The cat is trying to look larger to ward off threats. Give them space immediately.</li>
        <li><strong>Tucked under the body:</strong> Submissive, nervous, or in pain.</li>
        <li><strong>Swaying or twitching back and forth:</strong> Agitated or highly focused (e.g., when hunting or playing). It's best not to pet them right now.</li>
      </ul>
      
      <h3>2. Listening to Ears</h3>
      <p>Cat ears are highly mobile and expressive:</p>
      <ul>
        <li><strong>Facing forward:</strong> Alert, curious, and relaxed.</li>
        <li><strong>Flat against the head ('airplane ears'):</strong> Frightened, defensive, or ready to fight. This is a clear warning sign.</li>
        <li><strong>Twitching or rotating:</strong> Listening closely to the environment; they are alert but not necessarily distressed.</li>
      </ul>
      
      <h3>3. The Eyes Have It</h3>
      <p>Pay attention to pupil size and blinking patterns. Dilated (large) pupils can indicate excitement, fear, or playfulness. Constricted (slit-like) pupils suggest tension or anger. A slow blink, often called a "cat kiss," is the ultimate sign of trust and affection. Try slow-blinking back at your cat to return the love!</p>
    `
  },
  {
    id: "post-pet-nutrition",
    title: "Pet Nutrition: Feeding Your Pet for a Long, Healthy Life",
    category: "Health",
    excerpt: "What should you feed your pet? Understand nutritional labels, learn which ingredients to avoid, and discover how to choose the best diet for your pet.",
    author: "Dr. Marcus Vance, Veterinary Nutritionist",
    date: "August 8, 2026",
    readTime: "6 min read",
    colorTheme: "#E8DAEF",
    content: `
      <p>Just like humans, pets require a balanced diet of proteins, healthy fats, vitamins, minerals, and water to thrive. However, navigating the pet food aisle can be overwhelming. Here's what you need to look for.</p>
      
      <h3>1. Reading Pet Food Labels</h3>
      <p>The first ingredient listed on the package should be a high-quality protein source, such as chicken, beef, salmon, or lamb, rather than meat by-products or grains. Look for foods that state they are "complete and balanced," meaning they meet nutritional profiles established by animal feed control officials.</p>
      
      <h3>2. Dry Food vs. Wet Food</h3>
      <p>Both kibble (dry food) and canned (wet) food have distinct benefits:</p>
      <ul>
        <li><strong>Kibble:</strong> Convenient, cost-effective, and helps maintain dental health by scraping away plaque as they chew.</li>
        <li><strong>Wet Food:</strong> Contains high moisture content, which is crucial for kidney and urinary tract health, especially in cats who naturally have a low thirst drive. It is also highly palatable for picky eaters or older pets with dental pain.</li>
      </ul>
      
      <h3>3. Harmful Foods to Avoid</h3>
      <p>Never feed your pets human foods that are toxic to them. Common toxic foods include:</p>
      <ul>
        <li>Chocolate, caffeine, and alcohol (cause severe heart and nervous system issues).</li>
        <li>Grapes and raisins (can cause acute kidney failure in dogs).</li>
        <li>Onions, garlic, and chives (damage red blood cells).</li>
        <li>Xylitol (artificial sweetener found in peanut butter, gum, etc. which causes rapid insulin spikes).</li>
      </ul>
      
      <h3>4. Weight Management</h3>
      <p>Obesity is the number one nutritional disease in pets, leading to diabetes, joint pain, and heart disease. Measure your pet's food with a measuring cup rather than guessing, and keep treats to less than 10% of their total daily calorie intake.</p>
    `
  }
];
