//INSTRUCTIONS: https://docs.google.com/document/d/19D3d5jrXEKNnr6SvOl0r8zUG8DWcou2ImW0CdLA1WGQ/edit?usp=sharing

const horoscopeData = {
	horoscopes: {
		date: "2023-11-30",
		astroSigns: [
			{
				sign: "Aries",
				dateRange: "March 21 - April 19",
				dailyHoroscope:
					"Today is a day for bold actions. Trust your instincts and take the leap you've been considering.",
				luckyNumbers: [3, 17, 21],
				key: 0,
				icon: "https://openmoji.org/data/color/svg/2648.svg"
			},
			{
				sign: "Taurus",
				dateRange: "April 20 - May 20",
				dailyHoroscope:
					"Patience will be your ally today. Good things come to those who wait, so don't rush into decisions.",
				luckyNumbers: [5, 14, 29],
				key: 1,
				icon: "https://openmoji.org/data/color/svg/2649.svg"
			},
			{
				sign: "Gemini",
				dateRange: "May 21 - June 20",
				dailyHoroscope:
					"Communication is key today. Reach out to an old friend or a family member you haven't spoken to in a while.",
				luckyNumbers: [2, 16, 23],
				key: 2,
				icon: "https://openmoji.org/data/color/svg/264A.svg"
			},
			{
				sign: "Cancer",
				dateRange: "June 21 - July 22",
				dailyHoroscope:
					"Embrace your creative side. Today is a perfect day for starting a new artistic project.",
				luckyNumbers: [7, 19, 25],
				key: 3,
				icon: "https://openmoji.org/data/color/svg/264B.svg"
			},
			{
				sign: "Leo",
				dateRange: "July 23 - August 22",
				dailyHoroscope:
					"Your leadership skills will be in demand today. Take charge in a group situation and guide others to success.",
				luckyNumbers: [1, 8, 22],
				key: 4,
				icon: "https://openmoji.org/data/color/svg/264C.svg"
			},
			{
				sign: "Virgo",
				dateRange: "August 23 - September 22",
				dailyHoroscope:
					"Pay attention to the small details today. Your meticulousness will lead to a significant breakthrough.",
				luckyNumbers: [4, 11, 26],
				key: 5,
				icon: "https://openmoji.org/data/color/svg/264D.svg"
			},
			{
				sign: "Libra",
				dateRange: "September 23 - October 22",
				dailyHoroscope:
					"Seek balance in your life. Take time for yourself and focus on your personal well-being.",
				luckyNumbers: [6, 15, 24],
				key: 6,
				icon: "https://openmoji.org/data/color/svg/264E.svg"
			},
			{
				sign: "Scorpio",
				dateRange: "October 23 - November 21",
				dailyHoroscope:
					"A mystery may unfold today. Trust your intuition and follow where it leads.",
				luckyNumbers: [9, 18, 27],
				key: 7,
				icon: "https://openmoji.org/data/color/svg/264F.svg"
			},
			{
				sign: "Sagittarius",
				dateRange: "November 22 - December 21",
				dailyHoroscope:
					"Adventure calls to you. Embrace new experiences and open yourself to learning.",
				luckyNumbers: [3, 12, 21],
				key: 8,
				icon: "https://openmoji.org/data/color/svg/2650.svg"
			},
			{
				sign: "Capricorn",
				dateRange: "December 22 - January 19",
				dailyHoroscope:
					"Discipline and hard work will be fruitful. Focus on your goals and you'll achieve great things.",
				luckyNumbers: [8, 16, 23],
				key: 9,
				icon: "https://openmoji.org/data/color/svg/2651.svg"
			},
			{
				sign: "Aquarius",
				dateRange: "January 20 - February 18",
				dailyHoroscope:
					"Innovation is your theme today. Think outside the box and explore new ideas.",
				luckyNumbers: [5, 13, 20],
				key: 10,
				icon: "https://openmoji.org/data/color/svg/2652.svg"
			},
			{
				sign: "Pisces",
				dateRange: "February 19 - March 20",
				dailyHoroscope:
					"Your empathy will be a blessing to someone in need. Listen and offer your support.",
				luckyNumbers: [2, 10, 22],
				key: 11,
				icon: "https://openmoji.org/data/color/svg/2653.svg"
			}
		]
	}
};

const form = document.querySelector(".zodiac-form");
// 1) created a  variable const form with added query selector and class name.

const suggestionClass = document.querySelector(".suggestion");

form.addEventListener("submit", onSubmit);
//2) create event listener

function onSubmit(event) {
	//3) create and define  the function
	event.preventDefault();

	const data = Object.fromEntries(new FormData(event.target).entries());
	// 4) create Data function
	// selecting the chosen sign from the entries on the form

	const selectedSign = data.zodiac;

	// clear previous results, before showing new results
	suggestionClass.innerHTML = "";

	// message if nothing is selected, or results not found
	let message = "Please select a valid zodiac sign.";

	// Step 3: created a for Loop to loop through all horoscopes and find the right match using if/else
	for (let i = 0; i < horoscopeData.horoscopes.astroSigns.length; i++) {
		// const horrorscope represents the current zodiac object in each iteration.
		const horrorscope = horoscopeData.horoscopes.astroSigns[i];

		// 5) Create if/else statement to check match
		if (horrorscope.sign.toLowerCase() === selectedSign.toLowerCase()) {
			// created img element for the zodiac icon
			const iconImg = document.createElement("img");
			iconImg.src = horrorscope.icon;
			iconImg.alt = horrorscope.sign;
			iconImg.width = 80;

			// created sign <p>
			const signP = document.createElement("p");
			signP.textContent = "Your Sign is " + horrorscope.sign;

			// created dateRange <p>
			const dateP = document.createElement("p");
			dateP.textContent =
				"The Date Range for " + horrorscope.sign + " is " + horrorscope.dateRange;

			// created dailyHoroscope <p>
			const dailyP = document.createElement("p");
			dailyP.textContent = "Your Horoscope today is " + horrorscope.dailyHoroscope;

			// created luckyNumbers <p>
			const luckyP = document.createElement("p");
			luckyP.textContent = "Lucky Numbers: " + horrorscope.luckyNumbers.join(", ");
			// .join(", ") converts the array into a string like

			// Appended elements from above
			suggestionClass.appendChild(iconImg);
			suggestionClass.appendChild(signP);
			suggestionClass.appendChild(dateP);
			suggestionClass.appendChild(dailyP);
			suggestionClass.appendChild(luckyP);

			break; // stop the loop once we find the match
		}
	}

	form.reset();
	//7) Created form.reset
}
