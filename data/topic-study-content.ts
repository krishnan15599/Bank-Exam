import type { ConceptSection, ShortcutTrick, StructuredQuestion, TopicStudyContent, TheorySection } from "@/types/bank-exam";

type CategoryKey =
  | "calculation"
  | "arithmetic"
  | "finance"
  | "work"
  | "motion"
  | "ages-mixture"
  | "data-interpretation"
  | "algebra"
  | "series"
  | "coding"
  | "relations"
  | "direction"
  | "syllogism"
  | "input-output"
  | "data-sufficiency"
  | "arrangement"
  | "ranking-inequality";

type CategoryProfile = {
  difficultyLevel: string;
  estimatedStudyTime: string;
  coreIdea: string;
  concepts: string[];
  examples: string[];
  shortcuts: ShortcutTrick[];
  quickNotes: string[];
  formulas: string[];
  mistakes: Array<{ mistake: string; howToAvoid: string }>;
  answerChoices: string[];
};

const q = (
  question: string,
  options: string[],
  correctAnswer: string,
  detailedExplanation: string,
  difficulty: string,
  topic: string,
): StructuredQuestion => ({
  question,
  options,
  correctAnswer,
  detailedExplanation,
  difficulty,
  topic,
});

const rotateOptions = (correctAnswer: string, distractors: string[], seed: number) => {
  const options = [correctAnswer, ...distractors.slice(0, 3)];
  const rotation = seed % options.length;
  return [...options.slice(rotation), ...options.slice(0, rotation)];
};

function inferCategory(subjectTitle: string, topicTitle: string): CategoryKey {
  const title = topicTitle.toLowerCase();

  if (subjectTitle === "Quantitative Aptitude") {
    if (title.includes("simplification") || title.includes("bodmas") || title.includes("approximation")) return "calculation";
    if (
      title.includes("percentage") ||
      title.includes("ratio") ||
      title.includes("partnership") ||
      title.includes("average")
    ) {
      return "arithmetic";
    }
    if (
      title.includes("profit") ||
      title.includes("loss") ||
      title.includes("simple interest") ||
      title.includes("compound interest")
    ) {
      return "finance";
    }
    if (title.includes("time and work") || title.includes("pipes")) return "work";
    if (title.includes("time speed distance") || title.includes("boat")) return "motion";
    if (title.includes("ages") || title.includes("mixtures")) return "ages-mixture";
    if (title.includes("data interpretation")) return "data-interpretation";
    if (title.includes("quadratic")) return "algebra";
    if (title.includes("series")) return "series";
  }

  if (subjectTitle === "Reasoning Ability") {
    if (title.includes("alphabet series") || title.includes("number series")) return "series";
    if (title.includes("coding")) return "coding";
    if (title.includes("blood relation")) return "relations";
    if (title.includes("direction")) return "direction";
    if (title.includes("syllogism")) return "syllogism";
    if (title.includes("input output")) return "input-output";
    if (title.includes("data sufficiency")) return "data-sufficiency";
    if (
      title.includes("seating arrangement") ||
      title.includes("circular arrangement") ||
      title.includes("floor based") ||
      title.includes("box puzzles") ||
      title.includes("month/date")
    ) {
      return "arrangement";
    }
    if (title.includes("order") || title.includes("ranking") || title.includes("inequality")) return "ranking-inequality";
  }

  return "series";
}

function getProfile(category: CategoryKey, topicTitle: string, overview: string): CategoryProfile {
  switch (category) {
    case "calculation":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `These topics train you to simplify expressions, apply rules in the correct order, and save time in calculation-heavy bank exam questions.`,
        concepts: [
          "Identify the correct order of operations",
          "Reduce fractions and decimals early",
          "Use option elimination before long arithmetic",
          "Check bracket and power handling carefully",
          "Verify the final answer against the question wording",
        ],
        examples: ["48 / 6 = 8", "49.8 rounds to 50", "18 + 12 - 6 = 24"],
        shortcuts: [
          {
            trick: "Solve from the inside out",
            explanation: "Always clear brackets and orders first, then division and multiplication, and finally addition and subtraction.",
            example: "In 8 + 2 x (5 - 3), solve the bracket first, then multiplication.",
            timeSavingTip: "It prevents avoidable mistakes and keeps the calculation neat.",
          },
          {
            trick: "Cancel common factors early",
            explanation: "If a fraction or product has common factors, reduce them before multiplying everything out.",
            example: "(12 x 15) / 6 becomes 2 x 15 = 30.",
            timeSavingTip: "This is faster than expanding the full expression.",
          },
          {
            trick: "Use approximation when options are far apart",
            explanation: "If the answer options are widely separated, rounding can quickly identify the closest value.",
            example: "39.8 x 10 is close to 400.",
            timeSavingTip: "Do not over-calculate when estimation is enough to eliminate answers.",
          },
          {
            trick: "Break long sums into friendly parts",
            explanation: "Rearrange numbers into easy pairs when the question allows it.",
            example: "25 + 19 + 31 = (25 + 31) + 19 = 56 + 19 = 75.",
            timeSavingTip: "Pairing makes mental math quicker and cleaner.",
          },
          {
            trick: "Check the final sign carefully",
            explanation: "In subtraction and negative-number questions, the last sign often decides the answer.",
            example: "7 - 12 = -5.",
            timeSavingTip: "A quick sign check saves unnecessary rework.",
          },
        ],
        quickNotes: [
          "Start with brackets, powers, division, multiplication, then addition and subtraction.",
          "Approximation is useful only when the options are clearly separated.",
          "Reduce common factors before multiplying big numbers.",
          "Keep calculations step-by-step instead of doing everything mentally at once.",
          "Check signs carefully when negatives are involved.",
          "Use elimination to remove impossible options quickly.",
          "Read the expression from left to right after handling the priority rules.",
          "Recheck the final value against the wording of the question.",
        ],
        formulas: [
          "BODMAS: Brackets, Orders, Division, Multiplication, Addition, Subtraction",
          "Approximation: round values only when the options allow it",
          "Fraction simplification: divide numerator and denominator by a common factor",
          "A x (B + C) = A x B + A x C",
          "(A x B) / C can often be simplified by canceling common factors first",
        ],
        mistakes: [
          {
            mistake: "Ignoring the order of operations",
            howToAvoid: "Always finish brackets and powers before moving to multiplication, division, addition, and subtraction.",
          },
          {
            mistake: "Rounding too early in approximation questions",
            howToAvoid: "Round only after understanding whether the options are close or far apart.",
          },
          {
            mistake: "Skipping a sign while simplifying",
            howToAvoid: "Write each intermediate step clearly, especially when negatives appear.",
          },
          {
            mistake: "Doing long multiplication without simplification",
            howToAvoid: "Look for common factors to reduce the size of the numbers first.",
          },
          {
            mistake: "Trusting the first answer that looks familiar",
            howToAvoid: "Always verify the answer with one quick recheck before finalizing.",
          },
        ],
        answerChoices: [
          "Apply the standard rule first",
          "Guess from the options",
          "Ignore brackets",
          "Memorize without checking",
        ],
      };
    case "arithmetic":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `These topics connect everyday arithmetic with bank-exam speed techniques such as ratio, percentage, average, and proportional reasoning.`,
        concepts: [
          "Convert fractions, decimals, and percentages quickly",
          "Track the whole, the part, and the ratio carefully",
          "Use weighted thinking for averages and mixtures",
          "Translate word problems into simple equations",
          "Compare values using ratio scaling",
        ],
        examples: ["25% = 1/4", "2:3 means 2 parts to 3 parts", "Average of 40 and 60 is 50"],
        shortcuts: [
          {
            trick: "Use percentage as a fraction",
            explanation: "Many percentage questions become easier when you change them into fractions.",
            example: "20% = 1/5 and 50% = 1/2.",
            timeSavingTip: "This avoids repeated decimal conversion.",
          },
          {
            trick: "Scale ratios by the same multiplier",
            explanation: "If a ratio is known, multiply both sides by the same number to fit the required total.",
            example: "2:3 scaled by 4 becomes 8:12.",
            timeSavingTip: "This helps in partnership and mixture questions.",
          },
          {
            trick: "Average is total divided by count",
            explanation: "When the quantity is uniform, the average is simply the sum divided by the number of items.",
            example: "10, 20, and 30 have average 20.",
            timeSavingTip: "Use this directly instead of building a separate equation.",
          },
          {
            trick: "Use parts instead of actual values",
            explanation: "When a ratio is given, think in parts first and convert to numbers only at the end.",
            example: "In 3:5, treat the total as 8 parts.",
            timeSavingTip: "Parts save time in mixture and partnership questions.",
          },
          {
            trick: "Look for proportional change",
            explanation: "If one value grows by a percentage, the related value often changes in the same proportion.",
            example: "A 10% increase means multiply by 1.1.",
            timeSavingTip: "Use multiplier form to avoid repeated calculations.",
          },
        ],
        quickNotes: [
          "Percent means 'per hundred'.",
          "Ratio compares quantities in the same units.",
          "Average = total sum / number of terms.",
          "Partnership and mixture questions are easiest when you think in parts.",
          "Always check whether the question asks for increase, decrease, or total value.",
          "Convert the wording into a clean equation before calculating.",
          "Use scaling to avoid fractions where possible.",
          "Recheck units and totals before locking the answer.",
        ],
        formulas: [
          "% = (part / whole) x 100",
          "Ratio a:b means a parts and b parts",
          "Average = sum of values / number of values",
          "Percentage change = ((new - old) / old) x 100",
          "Weighted average = total value / total quantity",
        ],
        mistakes: [
          {
            mistake: "Mixing ratio with actual quantity",
            howToAvoid: "Treat ratio as parts first, then convert into numbers.",
          },
          {
            mistake: "Using the wrong base value in percentage change",
            howToAvoid: "Always check whether the question uses the original or the new value as the base.",
          },
          {
            mistake: "Forgetting to divide by the count while finding average",
            howToAvoid: "Average always needs total sum and number of items.",
          },
          {
            mistake: "Ignoring whether both quantities are in the same unit",
            howToAvoid: "Convert units first before applying ratio or percentage logic.",
          },
          {
            mistake: "Jumping to a formula without reading the question properly",
            howToAvoid: "Underline the asked value and then choose the correct relation.",
          },
        ],
        answerChoices: [
          "Translate words into ratios and percentages",
          "Skip unit checks",
          "Use random trial",
          "Focus only on last digit",
        ],
      };
    case "finance":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `These topics are built around profit, loss, discount, and interest, which are common bank-exam questions involving percentage growth and comparison.`,
        concepts: [
          "Identify CP, SP, MP, principal, rate, and time correctly",
          "Use percentage increase or decrease carefully",
          "Separate profit/loss from discount and interest logic",
          "Apply simple and compound growth in the right order",
          "Check whether the question asks for amount, profit, or rate",
        ],
        examples: ["Profit = SP - CP", "SI on 1000 at 10% for 2 years = 200", "10% discount means multiply by 0.9"],
        shortcuts: [
          {
            trick: "Keep CP and SP apart",
            explanation: "Profit and loss questions become simple when you mark cost price and selling price separately.",
            example: "If CP = 100 and SP = 120, profit = 20.",
            timeSavingTip: "Write CP/SP at the top before calculating.",
          },
          {
            trick: "Use multiplier form for percentage changes",
            explanation: "A 20% increase means multiply by 1.2, while a 20% decrease means multiply by 0.8.",
            example: "500 after 10% increase becomes 550.",
            timeSavingTip: "Multiplier form is faster than repeated percentage math.",
          },
          {
            trick: "Simple interest grows linearly",
            explanation: "For SI questions, the growth is the same every year because the interest is always on the original principal.",
            example: "SI = (1000 x 5 x 2)/100 = 100.",
            timeSavingTip: "You do not need compounding steps for SI.",
          },
          {
            trick: "Compound interest grows on growth",
            explanation: "CI uses the amount after each period, so the increase is applied repeatedly.",
            example: "1000 at 10% for 2 years becomes 1210.",
            timeSavingTip: "Use the compound multiplier if the rate is repeated.",
          },
          {
            trick: "Discount is just a reduction from marked price",
            explanation: "If the price is marked up and then discounted, handle the change step by step.",
            example: "20% discount on 500 gives 400.",
            timeSavingTip: "Convert discount into a direct multiplier when possible.",
          },
        ],
        quickNotes: [
          "CP = cost price, SP = selling price, MP = marked price.",
          "Profit = SP - CP and loss = CP - SP.",
          "Simple interest uses the original principal only.",
          "Compound interest applies interest on the updated amount.",
          "Discount is a reduction from the marked price.",
          "Use percentage multipliers to save time.",
          "Check whether the question asks for final amount or gain/loss.",
          "Keep units and time periods consistent.",
        ],
        formulas: [
          "Profit = SP - CP",
          "Loss = CP - SP",
          "Profit % = (Profit / CP) x 100",
          "Loss % = (Loss / CP) x 100",
          "SI = (P x R x T) / 100",
          "CI = P(1 + R/100)^T - P",
        ],
        mistakes: [
          {
            mistake: "Mixing up CP and SP",
            howToAvoid: "Write the labels next to the numbers before calculating.",
          },
          {
            mistake: "Applying simple interest steps to compound interest",
            howToAvoid: "Check whether interest is on the original principal or on the updated amount.",
          },
          {
            mistake: "Using discount like profit",
            howToAvoid: "Discount reduces marked price; profit compares SP and CP.",
          },
          {
            mistake: "Forgetting to convert percentage to multiplier form",
            howToAvoid: "Use 1 + r/100 or 1 - r/100 for faster calculations.",
          },
          {
            mistake: "Ignoring the exact time period",
            howToAvoid: "Interest questions depend strongly on the number of years or months.",
          },
        ],
        answerChoices: [
          "Write CP/SP or principal first",
          "Ignore rate",
          "Assume profit is always positive",
          "Skip percentage calculation",
        ],
      };
    case "work":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `Work-rate topics are solved by converting work into a single unit and comparing how quickly each person or pipe completes the job.`,
        concepts: [
          "Convert each worker into a rate per day",
          "Add or subtract rates instead of times",
          "Use LCM when work periods are different",
          "Treat pipes as positive or negative work",
          "Check whether the question asks for time, rate, or remaining work",
        ],
        examples: ["If A takes 5 days, rate = 1/5 per day", "A and B together add their rates", "Inlet adds work, outlet removes work"],
        shortcuts: [
          {
            trick: "Use 1 unit of work",
            explanation: "Take the whole job as 1 unit and convert every person's contribution into a fraction of that job.",
            example: "If A finishes in 5 days, A does 1/5 of the work per day.",
            timeSavingTip: "This keeps the arithmetic uniform across the problem.",
          },
          {
            trick: "Combine rates directly",
            explanation: "When workers cooperate, add their work rates instead of their times.",
            example: "1/4 + 1/6 = 5/12 of the work per day.",
            timeSavingTip: "Rate addition is faster than converting back and forth.",
          },
          {
            trick: "Use LCM for joint time questions",
            explanation: "If several workers finish at different times, the LCM helps build a common work unit.",
            example: "5 days and 10 days can be handled with 10 units of work.",
            timeSavingTip: "The LCM avoids fraction confusion.",
          },
          {
            trick: "Treat pipes as work flow",
            explanation: "Inlet pipes add work and outlet pipes subtract work, so use positive and negative rates.",
            example: "Filling rate minus leakage rate gives net rate.",
            timeSavingTip: "Net rate is what matters, not each pipe separately.",
          },
          {
            trick: "Look for efficiency instead of raw time",
            explanation: "More efficient workers have higher rates and contribute more work in less time.",
            example: "If A takes 3 days and B takes 6 days, A is twice as efficient as B.",
            timeSavingTip: "Efficiency is often the quickest comparison tool.",
          },
        ],
        quickNotes: [
          "Time and work questions are rate problems.",
          "A worker who takes fewer days has a higher rate.",
          "Together work means add rates, not times.",
          "For pipes, use positive for filling and negative for leaking.",
          "LCM is often useful for building a common work unit.",
          "Always identify whether the question asks for time remaining or total time.",
          "Write the whole job as 1 unit when possible.",
          "Check for efficiency comparisons in the wording.",
        ],
        formulas: [
          "Work done = rate x time",
          "If A takes x days, rate = 1/x",
          "Combined rate = sum of individual rates",
          "Time = 1 / combined rate",
          "Net pipe rate = inlet rate - outlet rate",
        ],
        mistakes: [
          {
            mistake: "Adding times instead of rates",
            howToAvoid: "Always convert days into rate before combining workers.",
          },
          {
            mistake: "Forgetting that a leak reduces work",
            howToAvoid: "Treat leakage as negative work.",
          },
          {
            mistake: "Ignoring the common work unit",
            howToAvoid: "Use 1 unit of work or the LCM-based unit to simplify calculations.",
          },
          {
            mistake: "Comparing time directly without looking at efficiency",
            howToAvoid: "Remember that lower time means higher efficiency.",
          },
          {
            mistake: "Mixing up partial work and full work",
            howToAvoid: "Keep track of how much of the total job is completed at each step.",
          },
        ],
        answerChoices: [
          "Convert everything into rate per day",
          "Add the times directly",
          "Treat all work as equal length",
          "Use only the bigger number",
        ],
      };
    case "motion":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `Motion questions are built on distance, speed, and time, with special cases like relative speed, upstream and downstream movement, and average speed.`,
        concepts: [
          "Use distance = speed x time",
          "Keep the same units throughout the question",
          "Relative speed changes when directions change",
          "Upstream and downstream change the effective speed",
          "Average speed depends on total distance and total time",
        ],
        examples: ["Distance = 60 x 2 = 120 km", "Upstream speed = boat speed - stream speed", "Downstream speed = boat speed + stream speed"],
        shortcuts: [
          {
            trick: "Write the unit first",
            explanation: "Convert everything to km/h, m/s, or minutes before starting the calculations.",
            example: "If time is in hours, keep speed in km/h.",
            timeSavingTip: "Consistent units prevent most mistakes.",
          },
          {
            trick: "Use relative speed for moving objects",
            explanation: "When two objects move towards or away from each other, compare their relative speed instead of handling them separately.",
            example: "If two trains move in opposite directions, their speeds add.",
            timeSavingTip: "Relative speed is often the fastest route to the answer.",
          },
          {
            trick: "Split upstream and downstream speeds",
            explanation: "For boat questions, one formula handles both directions once the boat and stream speeds are known.",
            example: "Boat 12 and stream 2 gives downstream 14 and upstream 10.",
            timeSavingTip: "Always identify the direction before calculating.",
          },
          {
            trick: "Average speed is not the simple average",
            explanation: "Use total distance divided by total time when the speeds are different.",
            example: "Traveling 60 km at 30 km/h and 60 km at 60 km/h gives average speed 40 km/h.",
            timeSavingTip: "Do not average the speeds directly unless the times are equal.",
          },
          {
            trick: "Check whether the question asks for time or speed",
            explanation: "The formula changes depending on the required value.",
            example: "Time = distance / speed.",
            timeSavingTip: "Underline the asked value before applying any formula.",
          },
        ],
        quickNotes: [
          "Distance, speed, and time are directly related.",
          "Keep units consistent before using formulas.",
          "Relative speed is important in collision and chase questions.",
          "Upstream speed is less than boat speed; downstream speed is more.",
          "Average speed = total distance / total time.",
          "Break long motion journeys into separate legs.",
          "Read the direction carefully before solving.",
          "Do not average speeds blindly when times differ.",
        ],
        formulas: [
          "Distance = Speed x Time",
          "Speed = Distance / Time",
          "Time = Distance / Speed",
          "Upstream speed = boat speed - stream speed",
          "Downstream speed = boat speed + stream speed",
        ],
        mistakes: [
          {
            mistake: "Mixing different units of speed and time",
            howToAvoid: "Convert everything to one unit system before calculating.",
          },
          {
            mistake: "Averaging speeds directly when the time is different",
            howToAvoid: "Use total distance / total time for average speed.",
          },
          {
            mistake: "Forgetting that upstream is slower than boat speed",
            howToAvoid: "Remember that current reduces speed against the flow.",
          },
          {
            mistake: "Ignoring the direction in relative motion questions",
            howToAvoid: "Check whether objects move in the same or opposite direction.",
          },
          {
            mistake: "Applying the wrong formula to a time or speed question",
            howToAvoid: "Underline what is being asked and use the matching formula only.",
          },
        ],
        answerChoices: [
          "Keep units consistent and use speed x time",
          "Subtract distance from time",
          "Ignore direction",
          "Use decimal only",
        ],
      };
    case "ages-mixture":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `Age questions are equation-based, while mixture questions are weighted-average problems. Both reward clean setup and careful comparison.`,
        concepts: [
          "Translate the sentence into an equation",
          "Use present, past, and future ages correctly",
          "Track ratios and totals in mixture questions",
          "Use weighted average logic for blending",
          "Check whether the clue gives a difference, ratio, or sum",
        ],
        examples: ["If father is 3 times son's age, write F = 3S", "Average of 40 and 60 is 50", "Mixture ratio depends on the parts combined"],
        shortcuts: [
          {
            trick: "Convert age words into variables",
            explanation: "Use variables for current ages and write the relation exactly as the clue says.",
            example: "If A is 5 years older than B, write A = B + 5.",
            timeSavingTip: "This avoids confusion when the question has multiple people.",
          },
          {
            trick: "Use the present as the anchor",
            explanation: "Build all past or future age relations from the present age unless the question asks otherwise.",
            example: "After 4 years, add 4 to each current age.",
            timeSavingTip: "One anchor keeps the equation clean.",
          },
          {
            trick: "Think in parts for mixtures",
            explanation: "For blending problems, compare parts rather than rushing into decimals.",
            example: "3 litres and 2 litres give 5 litres total.",
            timeSavingTip: "Part-based thinking is faster and less error-prone.",
          },
          {
            trick: "Use alligation for weighted averages",
            explanation: "When two quantities with different values are mixed, the average lies between them.",
            example: "Mixing 10 and 20 gives a mean somewhere in between.",
            timeSavingTip: "Alligation quickly tells you the balance of the mix.",
          },
          {
            trick: "Check the time shift in age problems",
            explanation: "If the relation is after some years, increase each age by the same amount.",
            example: "In 5 years, both ages rise by 5.",
            timeSavingTip: "A common time shift is easier than separate calculations.",
          },
        ],
        quickNotes: [
          "Age questions are just algebra in words.",
          "Mixture questions depend on weighted averages.",
          "Use one variable per unknown age or quantity.",
          "Always check whether the clue is about present, past, or future.",
          "In mixtures, the final average must lie between the two source values.",
          "Write the totals before doing any arithmetic.",
          "Part and whole are both important in mixture reasoning.",
          "A clean equation is faster than trial and error.",
        ],
        formulas: [
          "Current age relation: A = B + x",
          "After n years: A + n and B + n",
          "Average = total / count",
          "Weighted mean = (sum of all weighted values) / (sum of weights)",
          "Alligation balances quantities through difference in values",
        ],
        mistakes: [
          {
            mistake: "Forgetting to update ages after years pass",
            howToAvoid: "Add the same number of years to every age in the relation.",
          },
          {
            mistake: "Treating mixture averages like simple averages",
            howToAvoid: "Use weights because quantities may be unequal.",
          },
          {
            mistake: "Using the wrong base in ratio questions",
            howToAvoid: "Check whether the ratio refers to parts, ages, or total value.",
          },
          {
            mistake: "Not writing an equation in age questions",
            howToAvoid: "Translate the words into algebra before solving.",
          },
          {
            mistake: "Ignoring units in mixture questions",
            howToAvoid: "Keep litres, kilograms, or other units the same for all parts.",
          },
        ],
        answerChoices: [
          "Form equations or weighted averages",
          "Guess the ages",
          "Use only the largest number",
          "Ignore ratios",
        ],
      };
    case "data-interpretation":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "4 to 6 hours",
        coreIdea: `Data Interpretation trains you to read tables, charts, and graphs quickly, compute the asked value, and avoid reading the wrong row or column.`,
        concepts: [
          "Read the title, axis, and units first",
          "Identify totals, differences, ratios, and percentages",
          "Use approximation when exactness is not needed",
          "Compare values across rows or categories carefully",
          "Watch for the exact year, month, or group asked in the question",
        ],
        examples: ["Read the correct row before calculating", "Percentage change = (new - old) / old x 100", "Average = total / count"],
        shortcuts: [
          {
            trick: "Read the label before the numbers",
            explanation: "The heading tells you what the numbers represent, so check it before computing anything.",
            example: "A table may use sales, profit, or production, each with different meanings.",
            timeSavingTip: "Label-first reading prevents wrong calculations.",
          },
          {
            trick: "Use percentage change quickly",
            explanation: "Many DI questions ask for increase or decrease instead of raw values.",
            example: "If 100 becomes 120, the increase is 20%.",
            timeSavingTip: "Change questions are common and easy to score.",
          },
          {
            trick: "Approximate when exactness is not required",
            explanation: "If the options are separated widely, a quick estimate is enough to choose the right answer.",
            example: "49.6 and 50.1 can both be rounded to 50.",
            timeSavingTip: "Save time for the tougher questions in the set.",
          },
          {
            trick: "Compare totals before percentages",
            explanation: "Often the quickest path is to compare the raw totals first and then move to percentage if needed.",
            example: "Total output across months may show the trend directly.",
            timeSavingTip: "Totals can be faster than rebuilding every ratio.",
          },
          {
            trick: "Keep the asked column active in your mind",
            explanation: "DI mistakes often come from switching between rows or columns by accident.",
            example: "If the question asks for 2024, ignore the 2023 column.",
            timeSavingTip: "Mark the target column mentally before calculating.",
          },
        ],
        quickNotes: [
          "Data Interpretation is a read-and-calculate topic.",
          "Always identify the unit and year first.",
          "Use approximation if the options allow it.",
          "Look for totals, ratios, averages, and percentage change.",
          "Do not mix data from the wrong row or column.",
          "Read the chart heading before starting calculations.",
          "Comparisons are often faster than exact arithmetic.",
          "Keep track of what the question is actually asking.",
        ],
        formulas: [
          "Percentage change = ((new - old) / old) x 100",
          "Average = total / count",
          "Ratio = part : whole or part : part",
          "Difference = larger value - smaller value",
          "Total = sum of all categories",
        ],
        mistakes: [
          {
            mistake: "Reading the wrong row or year",
            howToAvoid: "Mark the asked category before doing any math.",
          },
          {
            mistake: "Ignoring the chart title or unit",
            howToAvoid: "Read the heading, axis, and unit first.",
          },
          {
            mistake: "Over-calculating when an estimate is enough",
            howToAvoid: "Use approximation if the options are far apart.",
          },
          {
            mistake: "Forgetting to compare like with like",
            howToAvoid: "Make sure you compare the same category, time period, or unit.",
          },
          {
            mistake: "Using the wrong base in percentage questions",
            howToAvoid: "Base is usually the original value, not the changed one.",
          },
        ],
        answerChoices: [
          "Read the table or chart carefully",
          "Assume data from memory",
          "Choose the largest number",
          "Skip the headings",
        ],
      };
    case "algebra":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `Quadratic-equation style questions test factorization, formula use, and the relationship between roots and coefficients.`,
        concepts: [
          "Recognize the standard quadratic form",
          "Factorize when possible before using the formula",
          "Use the sum and product of roots",
          "Check the discriminant for the nature of roots",
          "Translate word statements into equations accurately",
        ],
        examples: ["x^2 - 5x + 6 = (x - 2)(x - 3)", "Sum of roots = -b/a", "Product of roots = c/a"],
        shortcuts: [
          {
            trick: "Look for factor pairs first",
            explanation: "If the quadratic can be split neatly, factorization is usually faster than the full formula.",
            example: "x^2 - 7x + 12 = (x - 3)(x - 4).",
            timeSavingTip: "Try factor pairs before moving to the discriminant.",
          },
          {
            trick: "Use sum and product of roots",
            explanation: "The roots of ax^2 + bx + c = 0 obey a quick relationship with b and c.",
            example: "For x^2 - 5x + 6, roots add to 5 and multiply to 6.",
            timeSavingTip: "This helps in verifying answers fast.",
          },
          {
            trick: "Check the sign pattern",
            explanation: "The signs in the quadratic often guide factorization and root behavior.",
            example: "x^2 + 5x + 6 has positive product and positive sum.",
            timeSavingTip: "Sign checking avoids many silly mistakes.",
          },
          {
            trick: "Use the discriminant to judge roots",
            explanation: "The discriminant tells you whether roots are real, equal, or imaginary.",
            example: "D = b^2 - 4ac.",
            timeSavingTip: "A quick discriminant check can settle concept questions.",
          },
          {
            trick: "Convert word clues into equations first",
            explanation: "If the question is verbal, write the quadratic form before attempting the solution.",
            example: "Two consecutive integers can be written as x and x+1.",
            timeSavingTip: "Equation-first thinking is faster than guessing.",
          },
        ],
        quickNotes: [
          "Standard form: ax^2 + bx + c = 0.",
          "Try factorization before the formula method.",
          "Sum of roots = -b/a.",
          "Product of roots = c/a.",
          "Discriminant D = b^2 - 4ac.",
          "Check sign patterns carefully.",
          "The question may ask about roots, values, or nature of roots.",
          "Write the equation clearly before solving.",
        ],
        formulas: [
          "ax^2 + bx + c = 0",
          "Sum of roots = -b/a",
          "Product of roots = c/a",
          "Discriminant D = b^2 - 4ac",
          "If D > 0, roots are real and distinct",
        ],
        mistakes: [
          {
            mistake: "Forgetting to bring every term to one side",
            howToAvoid: "Rewrite the equation in standard form first.",
          },
          {
            mistake: "Skipping factorization and using the formula too early",
            howToAvoid: "Try the simpler method before the longer one.",
          },
          {
            mistake: "Mixing up sum and product of roots",
            howToAvoid: "Remember sum comes from -b/a and product from c/a.",
          },
          {
            mistake: "Ignoring the discriminant sign",
            howToAvoid: "Check D before making a conclusion about roots.",
          },
          {
            mistake: "Poor sign handling in algebraic expressions",
            howToAvoid: "Write every sign carefully and simplify line by line.",
          },
        ],
        answerChoices: [
          "Factorize or use quadratic formula",
          "Always guess roots",
          "Ignore the sign of c",
          "Use addition only",
        ],
      };
    case "series":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `Series topics test pattern spotting, whether the pattern is based on numbers, letters, differences, or alternating arrangements.`,
        concepts: [
          "Check the difference between consecutive terms",
          "Look for multiplication or division patterns",
          "Split the series into odd and even positions",
          "Watch for alternating additions and subtractions",
          "Use the same pattern to find a missing or wrong term",
        ],
        examples: ["2, 4, 8, 16", "A, C, E, G", "5, 8, 11, 14"],
        shortcuts: [
          {
            trick: "Start with differences",
            explanation: "The first step in most number series is to compute consecutive differences.",
            example: "5, 8, 11, 14 has a constant difference of 3.",
            timeSavingTip: "Difference checks are the fastest way to detect a pattern.",
          },
          {
            trick: "Test odd and even positions separately",
            explanation: "If one pattern does not fit, split the terms into two interleaved series.",
            example: "Terms 1, 3, 5 may grow differently from terms 2, 4, 6.",
            timeSavingTip: "This is especially useful in mixed pattern questions.",
          },
          {
            trick: "Check multiplication or powers",
            explanation: "Some series grow by multiplying or by using powers instead of adding fixed differences.",
            example: "2, 4, 8, 16 doubles every time.",
            timeSavingTip: "Growth patterns often appear in bank exams.",
          },
          {
            trick: "Use reverse checking for wrong terms",
            explanation: "If one term looks odd, test the series without that term and see whether the pattern becomes clean.",
            example: "Remove the suspicious term and recheck the progression.",
            timeSavingTip: "Reverse checking is faster than reworking the whole sequence.",
          },
          {
            trick: "Look for letter shifts in alphabet series",
            explanation: "Letters usually move by a fixed number of positions or by alternating jumps.",
            example: "A, C, E, G moves by +2 each time.",
            timeSavingTip: "Convert letters to positions to make the pattern visible.",
          },
        ],
        quickNotes: [
          "Find the pattern first, not the answer first.",
          "Differences, ratios, and alternating positions are the main clues.",
          "Split the sequence if one overall rule does not fit.",
          "Wrong-term questions can often be solved by checking the pattern without one term.",
          "Letters can be treated like numbers through their positions.",
          "Do not assume the pattern is only addition.",
          "Check for squaring, cubing, or mixed operations when needed.",
          "Use the simplest rule that fits the whole series.",
        ],
        formulas: [
          "Common difference = next term - current term",
          "Odd/even split can reveal hidden patterns",
          "Letter position: A=1, B=2, ..., Z=26",
          "Alternating series often use two rules in one sequence",
          "Multiplicative series may use repeated x2, x3, or powers",
        ],
        mistakes: [
          {
            mistake: "Looking only for addition patterns",
            howToAvoid: "Check difference, multiplication, and alternating rules too.",
          },
          {
            mistake: "Ignoring the odd-even split",
            howToAvoid: "Separate the series if the sequence looks irregular.",
          },
          {
            mistake: "Forgetting that alphabet positions matter",
            howToAvoid: "Convert letters into numbers before checking the pattern.",
          },
          {
            mistake: "Replacing a wrong term without verifying the full pattern",
            howToAvoid: "Recheck the entire sequence after changing the term.",
          },
          {
            mistake: "Choosing a complicated rule when a simple one fits",
            howToAvoid: "Use the shortest rule that explains every term.",
          },
        ],
        answerChoices: [
          "Find the pattern term by term",
          "Take random differences",
          "Ignore position",
          "Use only multiplication",
        ],
      };
    case "coding":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `Coding-decoding questions test how symbols, letters, or words are transformed using a fixed rule.`,
        concepts: [
          "Identify the substitution rule",
          "Check whether the code is forward, backward, or shifted",
          "Look for consistent symbol mapping",
          "Compare repeated letters and repeated words",
          "Track the exact change from input to output",
        ],
        examples: ["If A becomes B, the shift is +1", "A word can be encoded by reversing its letters", "Symbols may represent fixed letters"],
        shortcuts: [
          {
            trick: "Check repeated elements first",
            explanation: "If the same letter or word appears twice, its code usually stays the same in every instance.",
            example: "A repeated symbol should map to the same letter each time.",
            timeSavingTip: "This quickly reveals the mapping rule.",
          },
          {
            trick: "Look for shifts in the alphabet",
            explanation: "Many codes shift letters forward or backward by a fixed number.",
            example: "A -> C means a shift of +2.",
            timeSavingTip: "Convert letters to positions for faster analysis.",
          },
          {
            trick: "Test reversal and swapping",
            explanation: "Some coding questions reverse the order or swap parts of the word.",
            example: "BANK may appear as KNAB if reversed.",
            timeSavingTip: "Try order-based changes before overthinking the code.",
          },
          {
            trick: "Map symbols to actions",
            explanation: "In symbol coding, each sign may mean a fixed operation or letter replacement.",
            example: "+, -, x, or # can each stand for a different pattern.",
            timeSavingTip: "Make a small mapping table on paper.",
          },
          {
            trick: "Use the same rule for every example",
            explanation: "The best code is the one that explains every pair consistently.",
            example: "If two given pairs follow the same shift, the answer usually does too.",
            timeSavingTip: "Consistency is the key to cracking the code.",
          },
        ],
        quickNotes: [
          "Look for a fixed rule, not random changes.",
          "Repeated letters and words are strong clues.",
          "Shifts, reversals, and substitutions are common patterns.",
          "Write the code pairs side by side when possible.",
          "Convert letters to positions if the pattern is hidden.",
          "The same rule must work for all examples.",
          "Symbol questions need careful mapping.",
          "Keep the transformation process neat and consistent.",
        ],
        formulas: [
          "Letter shift: new position = old position +/- n",
          "Reversal means writing the word backward",
          "A repeated code should map to the same repeated element",
          "Mapping table helps track symbols and letters",
          "Consistency across pairs is the real test",
        ],
        mistakes: [
          {
            mistake: "Assuming one example is enough",
            howToAvoid: "Test the rule against all examples given in the question.",
          },
          {
            mistake: "Ignoring repeated letters or symbols",
            howToAvoid: "Repeated items are often the best clue to the pattern.",
          },
          {
            mistake: "Mixing up forward and backward shifts",
            howToAvoid: "Track the direction of change carefully.",
          },
          {
            mistake: "Forgetting to keep a mapping table",
            howToAvoid: "Write a small key for symbols and letters.",
          },
          {
            mistake: "Choosing the first pattern that looks plausible",
            howToAvoid: "Pick only the rule that works for every example.",
          },
        ],
        answerChoices: [
          "Map the code consistently",
          "Jump to the final answer",
          "Ignore repeated elements",
          "Use random substitution",
        ],
      };
    case "relations":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `Blood-relation questions are solved by building a family tree from the clues and then tracing the relationship step by step.`,
        concepts: [
          "Identify the family member words correctly",
          "Track generations carefully",
          "Notice gender words such as brother, sister, son, and daughter",
          "Build the relation step by step instead of guessing",
          "Use a diagram when the clue is long",
        ],
        examples: ["Mother's brother = maternal uncle", "Brother's son = nephew", "Father's sister = paternal aunt"],
        shortcuts: [
          {
            trick: "Draw a small family tree",
            explanation: "A quick diagram is the safest way to avoid confusion in relation questions.",
            example: "Place the person in the center and connect parents, siblings, and children.",
            timeSavingTip: "The diagram saves time when the clue has multiple links.",
          },
          {
            trick: "Mark the generation first",
            explanation: "First decide whether the relation is above, below, or on the same level as the person.",
            example: "Grandparents are one generation above parents.",
            timeSavingTip: "Generation check cuts down the search space quickly.",
          },
          {
            trick: "Pay attention to gender words",
            explanation: "Brother, sister, son, daughter, husband, and wife often decide the final relation.",
            example: "Brother's daughter is niece.",
            timeSavingTip: "Gender terms are the difference between similar answers.",
          },
          {
            trick: "Convert long statements into short links",
            explanation: "Break a long family clue into one relation at a time.",
            example: "A is B's father, B is C's sister, so A is C's father too.",
            timeSavingTip: "One-step links are easier to track.",
          },
          {
            trick: "Check the final relation wording",
            explanation: "The question may ask for uncle, aunt, cousin, nephew, or sibling.",
            example: "A person related through your parents' sibling is a cousin.",
            timeSavingTip: "Read the asked relation twice before choosing the option.",
          },
        ],
        quickNotes: [
          "Blood relation questions are family-tree problems.",
          "Generation and gender are the two strongest clues.",
          "Use a diagram whenever the clue has more than one link.",
          "Break a long statement into short steps.",
          "Check whether the relation is through mother's side or father's side.",
          "The final answer often depends on one gender word.",
          "Trace from the known person outward.",
          "Do not guess when the clue can be diagrammed.",
        ],
        formulas: [
          "Father's brother = paternal uncle",
          "Mother's sister = maternal aunt",
          "Brother's child = nephew or niece",
          "Sibling = same parents",
          "Cousin = child of your aunt or uncle",
        ],
        mistakes: [
          {
            mistake: "Ignoring whether the relation is from mother's or father's side",
            howToAvoid: "Label the side of the family at each step.",
          },
          {
            mistake: "Confusing nephew and niece",
            howToAvoid: "Check the gender of the child in the final link.",
          },
          {
            mistake: "Not drawing a diagram for long clues",
            howToAvoid: "Use a tree diagram as soon as the statement becomes multi-step.",
          },
          {
            mistake: "Mixing up generation levels",
            howToAvoid: "Count how many steps above or below the person each relation is.",
          },
          {
            mistake: "Assuming the answer too early",
            howToAvoid: "Trace every relation before selecting the option.",
          },
        ],
        answerChoices: [
          "Build a family tree",
          "Skip the diagram",
          "Ignore gender words",
          "Guess by memory",
        ],
      };
    case "direction":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `Direction-sense questions test movement, turns, and final position. The safest method is to track the path step by step.`,
        concepts: [
          "Keep north, south, east, and west clear in your mind",
          "Track left and right turns carefully",
          "Use a rough sketch when the path is long",
          "Measure displacement, not only path length",
          "Watch for the final facing direction",
        ],
        examples: ["4 km east then 3 km north", "Two right turns can lead to the original direction", "Final position may be a straight-line distance from the start"],
        shortcuts: [
          {
            trick: "Draw a quick arrow map",
            explanation: "A simple sketch is the fastest way to avoid direction confusion.",
            example: "Mark each turn with an arrow and label the distance.",
            timeSavingTip: "A rough diagram is often enough for MCQs.",
          },
          {
            trick: "Track facing direction after each turn",
            explanation: "The final direction depends on both movement and turns.",
            example: "If a person faces east and turns left, they face north.",
            timeSavingTip: "Update the facing direction after every instruction.",
          },
          {
            trick: "Use displacement for the final answer",
            explanation: "The shortest distance from start to end is often what the question asks.",
            example: "3 km east and 4 km north gives 5 km displacement.",
            timeSavingTip: "Displacement is usually quicker than tracing the full path.",
          },
          {
            trick: "Remember left/right relative to facing direction",
            explanation: "Left and right change depending on which way the person is facing.",
            example: "Facing north, left is west and right is east.",
            timeSavingTip: "Always update the facing direction first.",
          },
          {
            trick: "Combine same-direction movements",
            explanation: "If two steps are in the same direction, add them directly.",
            example: "2 km east and 5 km east = 7 km east.",
            timeSavingTip: "Same-direction steps are easy marks.",
          },
        ],
        quickNotes: [
          "Always know the current facing direction.",
          "Sketch the path if the clue has multiple turns.",
          "Same-direction movements add; opposite directions subtract.",
          "Displacement is the shortest path from start to end.",
          "Left and right are relative to the current facing direction.",
          "Count turns carefully.",
          "Do not confuse path length with final distance.",
          "The final facing direction may be part of the answer.",
        ],
        formulas: [
          "Displacement = shortest distance from start to end",
          "Net movement = forward movement - backward movement",
          "Opposite directions subtract",
          "Perpendicular movements can form a right triangle",
          "Left/right depend on the current facing direction",
        ],
        mistakes: [
          {
            mistake: "Forgetting the current facing direction",
            howToAvoid: "Update the facing direction after every turn.",
          },
          {
            mistake: "Mixing up left and right",
            howToAvoid: "Remember left/right are relative, not fixed.",
          },
          {
            mistake: "Using path length when the question asks for displacement",
            howToAvoid: "Check whether the question wants distance traveled or final distance.",
          },
          {
            mistake: "Skipping the sketch in a long question",
            howToAvoid: "Draw a small arrow map when the instructions are long.",
          },
          {
            mistake: "Adding opposite directions",
            howToAvoid: "Opposite directions must be subtracted.",
          },
        ],
        answerChoices: [
          "Track turns and distances carefully",
          "Ignore direction changes",
          "Use only the final distance",
          "Guess the compass point",
        ],
      };
    case "syllogism":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `Syllogism questions are about logical relationships between sets. The best approach is to test the statements using simple set logic.`,
        concepts: [
          "Understand all, some, and no statements",
          "Use Venn diagrams to represent the sets",
          "Check whether the conclusion is definitely true",
          "Separate possible conclusions from definite ones",
          "Apply logic consistently without adding extra assumptions",
        ],
        examples: ["All A are B", "Some B are C", "No A is C"],
        shortcuts: [
          {
            trick: "Convert statements into circles",
            explanation: "A Venn diagram often makes the relationship obvious.",
            example: "All A inside B means A is a subset of B.",
            timeSavingTip: "A quick sketch is faster than mental juggling.",
          },
          {
            trick: "Check definite truth only",
            explanation: "A conclusion is correct only if it must be true from the statements given.",
            example: "A possible statement is not enough unless it is guaranteed.",
            timeSavingTip: "Do not confuse possible with definite.",
          },
          {
            trick: "Read negative statements carefully",
            explanation: "Words like no, none, not, and cannot change the logical direction.",
            example: "No A are B means the sets do not overlap.",
            timeSavingTip: "Negatives often flip the answer.",
          },
          {
            trick: "Treat 'some' as overlap only",
            explanation: "'Some' means at least one common member, not all and not none.",
            example: "Some A are B means A and B overlap.",
            timeSavingTip: "Some is an overlap clue, not a total relation.",
          },
          {
            trick: "Look for transitivity only where valid",
            explanation: "If all A are B and all B are C, then all A are C, but 'some' statements need more caution.",
            example: "Subset logic is safe; mixed statements need careful checking.",
            timeSavingTip: "Do not over-apply transitivity.",
          },
        ],
        quickNotes: [
          "Use set logic, not guesswork.",
          "All, some, and no have precise meanings.",
          "A Venn diagram is the best quick tool.",
          "Definite conclusion is stronger than possible conclusion.",
          "Negative statements must be handled carefully.",
          "Some means overlap, not complete inclusion.",
          "Check the exact wording of the conclusion.",
          "Do not add assumptions not written in the statements.",
        ],
        formulas: [
          "All A are B => A is a subset of B",
          "Some A are B => A and B overlap",
          "No A are B => A and B do not overlap",
          "If A subset B and B subset C, then A subset C",
          "Conclusion is valid only if it follows definitely",
        ],
        mistakes: [
          {
            mistake: "Assuming a possible conclusion is definitely true",
            howToAvoid: "Accept only conclusions that must be true.",
          },
          {
            mistake: "Ignoring the meaning of some",
            howToAvoid: "Some means partial overlap, not full inclusion.",
          },
          {
            mistake: "Adding outside knowledge",
            howToAvoid: "Use only the statements given in the question.",
          },
          {
            mistake: "Missing the effect of negative words",
            howToAvoid: "Pay special attention to no, none, not, and cannot.",
          },
          {
            mistake: "Not drawing a Venn diagram",
            howToAvoid: "Use circles to keep the relationships clear.",
          },
        ],
        answerChoices: [
          "Use set logic and Venn thinking",
          "Jump to a conclusion",
          "Ignore negative statements",
          "Guess the middle option",
        ],
      };
    case "input-output":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 5 hours",
        coreIdea: `Input-output questions are about observing a repeated transformation rule across multiple steps and applying it consistently to the final answer.`,
        concepts: [
          "Identify the ordering rule",
          "Track how the list changes at each stage",
          "Notice whether sorting is by number, letter, length, or position",
          "Look for one fixed rule across all steps",
          "Write the intermediate stage neatly",
        ],
        examples: ["Words sorted alphabetically", "Numbers arranged in ascending order", "Items moved by a fixed step each round"],
        shortcuts: [
          {
            trick: "Observe the first and last stages",
            explanation: "The start and end patterns often reveal the rule faster than checking every step.",
            example: "A list moving from random order to sorted order shows the sorting basis.",
            timeSavingTip: "Start with the visible change instead of every tiny move.",
          },
          {
            trick: "Check whether the rule is based on size or alphabet",
            explanation: "Many questions sort by length, digit sum, or alphabetical order.",
            example: "Longer words may move to the right or left depending on the rule.",
            timeSavingTip: "Identify the sorting key first.",
          },
          {
            trick: "Look for repeated movement",
            explanation: "If one item moves a fixed number of places each step, the rest may follow the same pattern.",
            example: "The first item may shift two positions every round.",
            timeSavingTip: "Repeated motion is easier to track than random jumps.",
          },
          {
            trick: "Write the stage in a table",
            explanation: "A neat row-by-row table makes the transformation visible.",
            example: "Stage 1, Stage 2, Stage 3 can be aligned column wise.",
            timeSavingTip: "Tables reduce confusion in multi-step questions.",
          },
          {
            trick: "Fix the asked stage before solving",
            explanation: "The final query may ask for the state after a specific number of rounds.",
            example: "If the question asks for step 4, do not stop at step 3.",
            timeSavingTip: "Keep the target stage in mind throughout.",
          },
        ],
        quickNotes: [
          "Input-output is a pattern transformation topic.",
          "Find the sorting or shifting rule first.",
          "Track each step in order.",
          "Use a small table for clarity.",
          "Watch for order by number, letter, length, or sum.",
          "The same rule must work at every stage.",
          "Check the target stage carefully.",
          "Do not assume the rule changes midway unless the question says so.",
        ],
        formulas: [
          "Transformation rule must remain consistent",
          "Sorting may use alphabet, size, digit sum, or position",
          "Stage tracking helps reveal the hidden pattern",
          "Table method is best for multi-step changes",
          "Final stage answer depends on the exact asked round",
        ],
        mistakes: [
          {
            mistake: "Missing the sorting key",
            howToAvoid: "Check whether the order depends on letters, size, numbers, or a calculated value.",
          },
          {
            mistake: "Skipping intermediate stages",
            howToAvoid: "Write each stage clearly in sequence.",
          },
          {
            mistake: "Assuming the rule changes automatically",
            howToAvoid: "Use the same rule unless the question provides a new one.",
          },
          {
            mistake: "Forgetting the asked round or step",
            howToAvoid: "Mark the target stage before solving.",
          },
          {
            mistake: "Not using a table",
            howToAvoid: "A small table makes the transformation much easier to follow.",
          },
        ],
        answerChoices: [
          "Observe the changing order at each step",
          "Ignore the stage number",
          "Use random rearrangement",
          "Guess the middle item",
        ],
      };
    case "data-sufficiency":
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `Data sufficiency questions ask whether the statements are enough to answer the question, not to solve everything fully.`,
        concepts: [
          "Understand what exactly is being asked",
          "Check whether each statement alone is enough",
          "Test the statements together if needed",
          "Decide sufficiency, not the final numeric answer",
          "Eliminate options by checking completeness",
        ],
        examples: ["Statement 1 alone may be enough", "Both statements may be needed", "Neither statement may be sufficient"],
        shortcuts: [
          {
            trick: "Focus on sufficiency first",
            explanation: "Do not solve the whole problem unless the question really needs it.",
            example: "Ask: is the information enough, yes or no?",
            timeSavingTip: "Sufficiency logic is faster than full calculation.",
          },
          {
            trick: "Check each statement independently",
            explanation: "The key test is often whether statement 1 or statement 2 alone can answer the question.",
            example: "If one statement already gives the answer, the other is unnecessary.",
            timeSavingTip: "Independent checking saves time.",
          },
          {
            trick: "Combine statements only when needed",
            explanation: "If neither statement alone is enough, test them together.",
            example: "Two partial clues can become sufficient when combined.",
            timeSavingTip: "Do not combine too early.",
          },
          {
            trick: "Think in yes/no terms",
            explanation: "Many sufficiency questions are really about whether the answer can be uniquely determined.",
            example: "If two different answers are possible, the data is not sufficient.",
            timeSavingTip: "Uniqueness is the real test.",
          },
          {
            trick: "Check for multiple possibilities",
            explanation: "If one statement allows more than one value, it may be insufficient.",
            example: "x could be 2 or 3, so the statement is not enough.",
            timeSavingTip: "More than one possibility means no sufficiency.",
          },
        ],
        quickNotes: [
          "Do not fully solve if sufficiency is the goal.",
          "Check statement 1 alone, then statement 2 alone, then both together if needed.",
          "The answer must be unique to be sufficient.",
          "More than one possible answer means insufficient data.",
          "Read the exact question carefully.",
          "Use elimination when the options are sufficiency statements.",
          "Keep the logic focused on data amount, not just math.",
          "Combination is the last step, not the first.",
        ],
        formulas: [
          "Sufficient = one unique answer can be determined",
          "Insufficient = more than one answer remains possible",
          "Statement 1 alone test",
          "Statement 2 alone test",
          "Both statements together test",
        ],
        mistakes: [
          {
            mistake: "Solving the full question when only sufficiency is needed",
            howToAvoid: "Ask whether the data is enough, not what the exact answer is.",
          },
          {
            mistake: "Combining statements too early",
            howToAvoid: "Check each statement on its own first.",
          },
          {
            mistake: "Ignoring multiple possible answers",
            howToAvoid: "If more than one answer is possible, the data is not sufficient.",
          },
          {
            mistake: "Not reading the exact wording of the question",
            howToAvoid: "The question itself decides what counts as sufficient.",
          },
          {
            mistake: "Confusing impossible with insufficient",
            howToAvoid: "Insufficient means you cannot decide uniquely, not that the statement is wrong.",
          },
        ],
        answerChoices: [
          "Decide whether the statements alone are enough",
          "Solve the entire question first",
          "Ignore the statement order",
          "Guess the value",
        ],
      };
    case "arrangement":
      return {
        difficultyLevel: "Moderate to Hard",
        estimatedStudyTime: "4 to 6 hours",
        coreIdea: `Arrangement and puzzle questions are solved by placing all people, items, or events into a clear structure and checking every clue one by one.`,
        concepts: [
          "Choose the right frame: linear, circular, floor, box, or calendar",
          "Convert clues into fixed positions or relationships",
          "Use a table or diagram to track possibilities",
          "Eliminate impossible placements early",
          "Check each clue against the structure before finalizing",
        ],
        examples: ["5 people in a row", "8 items in a circle", "floors from bottom to top"],
        shortcuts: [
          {
            trick: "Draw the structure first",
            explanation: "A row, circle, floor stack, or grid should be created before the clues are filled in.",
            example: "For seating, draw the seats; for floors, draw the vertical stack.",
            timeSavingTip: "The correct structure stops many mistakes early.",
          },
          {
            trick: "Mark fixed positions quickly",
            explanation: "If a clue says first, last, top, bottom, opposite, or adjacent, lock those positions early.",
            example: "The tallest person on the top floor can be fixed first.",
            timeSavingTip: "Fixed positions reduce the search space quickly.",
          },
          {
            trick: "Use elimination for every clue",
            explanation: "If a placement breaks one clue, remove it immediately and move on.",
            example: "If two people cannot sit together, mark that as impossible.",
            timeSavingTip: "Elimination is faster than repeated rethinking.",
          },
          {
            trick: "Keep a clean grid of possibilities",
            explanation: "A grid makes it easier to track people, places, and conditions across clues.",
            example: "Rows for people and columns for positions help organize the puzzle.",
            timeSavingTip: "A grid saves time in longer arrangement sets.",
          },
          {
            trick: "Use extreme clues first",
            explanation: "Top, bottom, first, last, and opposite clues usually have the strongest impact.",
            example: "Place the only fixed position clue before the flexible ones.",
            timeSavingTip: "Extreme clues simplify the rest of the puzzle.",
          },
        ],
        quickNotes: [
          "Identify the structure before solving.",
          "Fix the strongest clues first.",
          "Use diagrams and tables for arrangement sets.",
          "Eliminate impossible placements quickly.",
          "Check adjacency, opposites, and order carefully.",
          "Treat each clue as a constraint.",
          "One fixed position can unlock the entire puzzle.",
          "Recheck the completed arrangement against every clue.",
        ],
        formulas: [
          "Linear arrangement = positions in a row",
          "Circular arrangement = all positions around a circle",
          "Opposite positions matter in circular sets",
          "Adjacent means next to each other",
          "Floor puzzles use vertical order from bottom to top",
        ],
        mistakes: [
          {
            mistake: "Choosing the wrong arrangement frame",
            howToAvoid: "First decide whether it is linear, circular, floor-based, or a grid puzzle.",
          },
          {
            mistake: "Ignoring a strong fixed-position clue",
            howToAvoid: "Place the strongest clue first to anchor the puzzle.",
          },
          {
            mistake: "Filling the puzzle without a table",
            howToAvoid: "Use a grid or diagram from the beginning.",
          },
          {
            mistake: "Overlooking adjacency or opposite conditions",
            howToAvoid: "Mark neighboring and opposite positions carefully.",
          },
          {
            mistake: "Not checking all clues after filling the puzzle",
            howToAvoid: "Verify the completed arrangement clue by clue.",
          },
        ],
        answerChoices: [
          "Place clues in a table or diagram",
          "Work without structure",
          "Ignore fixed positions",
          "Guess the arrangement",
        ],
      };
    case "ranking-inequality":
      return {
        difficultyLevel: "Easy to Moderate",
        estimatedStudyTime: "2 to 4 hours",
        coreIdea: `Ranking and inequality questions are solved by converting the clues into a clear order or comparison chain and then reading the result carefully.`,
        concepts: [
          "Understand rank from top or bottom",
          "Convert greater than and less than into a chain",
          "Handle equality carefully when it appears",
          "Use transitivity in a valid comparison chain",
          "Check relative position against the whole set",
        ],
        examples: ["A > B > C", "2nd from top", "Rank from bottom can be translated into total position"],
        shortcuts: [
          {
            trick: "Turn inequalities into an order line",
            explanation: "Write the chain from largest to smallest or vice versa to see the relation immediately.",
            example: "A > B > C shows a clear descending order.",
            timeSavingTip: "A line order is easier than mental comparison.",
          },
          {
            trick: "Convert top/bottom ranks into absolute positions",
            explanation: "If the total number is known, top and bottom ranks can be translated into exact positions.",
            example: "3rd from top in 10 people means 8th from bottom.",
            timeSavingTip: "This helps in ranking questions with mixed clues.",
          },
          {
            trick: "Check whether equality is allowed",
            explanation: "Sometimes two values can be equal, which changes the order.",
            example: "A >= B means A may equal B.",
            timeSavingTip: "Equality can decide the final answer.",
          },
          {
            trick: "Use transitivity carefully",
            explanation: "If A > B and B > C, then A > C, but only when the chain is consistent.",
            example: "The comparison must not break anywhere in the chain.",
            timeSavingTip: "Transitivity is valid only in a clean chain.",
          },
          {
            trick: "Look for direct and relative clues together",
            explanation: "A rank question is often easier when both the absolute position and pairwise comparison are used.",
            example: "Top rank plus comparison can narrow the answer fast.",
            timeSavingTip: "Combine clues only after writing them clearly.",
          },
        ],
        quickNotes: [
          "Ranking = position in an ordered list.",
          "Inequality = greater than, less than, or equal to.",
          "Top and bottom positions can be converted into exact ranks.",
          "Write comparison chains clearly.",
          "Equality changes the possible order.",
          "Use transitivity when the chain is valid.",
          "Be careful with relative position words.",
          "A clean order line is the fastest approach.",
        ],
        formulas: [
          "A > B > C means A is greater than B and B is greater than C",
          "nth from top = total - n + 1 from bottom",
          "Top rank and bottom rank are complementary when total is known",
          "Equality means values may be the same",
          "Transitivity: if A > B and B > C, then A > C",
        ],
        mistakes: [
          {
            mistake: "Mixing up top and bottom ranks",
            howToAvoid: "Convert one into the other using the total number of items.",
          },
          {
            mistake: "Ignoring equality in inequality chains",
            howToAvoid: "Check whether equal signs are allowed in the clue.",
          },
          {
            mistake: "Forgetting to write the chain clearly",
            howToAvoid: "Draw the order line before choosing an option.",
          },
          {
            mistake: "Applying transitivity when the chain is broken",
            howToAvoid: "Use it only when the comparison sequence is complete.",
          },
          {
            mistake: "Misreading relative terms like 'from top' or 'from bottom'",
            howToAvoid: "Underline the direction word before solving.",
          },
        ],
        answerChoices: [
          "Convert clues into a clear order",
          "Guess by appearance",
          "Ignore equality",
          "Use random ranking",
        ],
      };
    default:
      return {
        difficultyLevel: "Moderate",
        estimatedStudyTime: "3 to 4 hours",
        coreIdea: `This topic helps you identify the rule quickly, structure the data neatly, and solve the question with bank-exam speed.`,
        concepts: [
          "Read the question carefully",
          "Find the main rule",
          "Write the data in a clean format",
          "Check the easiest clue first",
          "Verify the final answer before moving on",
        ],
        examples: [overview],
        shortcuts: [
          {
            trick: "Use a simple structure",
            explanation: "A clean structure saves time in almost every exam question.",
            example: "Write the clue in a line or table before solving.",
            timeSavingTip: "Structure first, calculation second.",
          },
          {
            trick: "Start with the strongest clue",
            explanation: "The most specific clue usually unlocks the question fastest.",
            example: "A fixed value is more useful than a vague hint.",
            timeSavingTip: "Strong clues narrow the options quickly.",
          },
          {
            trick: "Eliminate wrong options early",
            explanation: "If an option breaks a rule, remove it immediately.",
            example: "A value that violates the condition cannot be the answer.",
            timeSavingTip: "Elimination is a major time saver.",
          },
          {
            trick: "Work step by step",
            explanation: "Small steps are usually safer than jumping to the final answer.",
            example: "Solve one clue at a time.",
            timeSavingTip: "Short steps reduce errors.",
          },
          {
            trick: "Recheck the final match",
            explanation: "Before marking the answer, ensure every clue is satisfied.",
            example: "A valid answer should fit all given conditions.",
            timeSavingTip: "A final review can save marks.",
          },
        ],
        quickNotes: [
          "Read, structure, solve, verify.",
          "Use the easiest clue first.",
          "Keep the working neat and short.",
          "Eliminate impossible options quickly.",
          "Check the answer against every clue.",
          "Do not rush the first interpretation.",
          "A clean diagram often helps.",
          "The exact wording matters.",
        ],
        formulas: [
          "No fixed formula; use the matching rule for the topic",
          "Clean structure improves accuracy",
          "Elimination saves time",
          "Step-by-step solving reduces errors",
          "Final verification is essential",
        ],
        mistakes: [
          {
            mistake: "Misreading the clue",
            howToAvoid: "Underline the important words before solving.",
          },
          {
            mistake: "Skipping the structure",
            howToAvoid: "Draw the table, line, or diagram first.",
          },
          {
            mistake: "Ignoring a key condition",
            howToAvoid: "Check every clue before finalizing the answer.",
          },
          {
            mistake: "Rushing to the first option that looks right",
            howToAvoid: "Test the option against the full clue set.",
          },
          {
            mistake: "Not verifying the answer",
            howToAvoid: "Do one quick recheck before moving on.",
          },
        ],
        answerChoices: [
          "Use the matching rule and structure",
          "Guess quickly",
          "Ignore the clues",
          "Pick the longest option",
        ],
      };
  }
}

function buildConcepts(topicTitle: string, category: CategoryKey, profile: CategoryProfile): ConceptSection[] {
  return profile.concepts.map((concept, index) => ({
    concept,
    explanation: `${topicTitle} usually rewards this idea: ${concept.toLowerCase()}. Keep it in mind when the question looks long or mixed.`,
    example: profile.examples[index % profile.examples.length] ?? `${topicTitle} example ${index + 1}`,
  }));
}

function buildTheory(topicTitle: string, overview: string, profile: CategoryProfile): TheorySection[] {
  const headings = [
    `What is ${topicTitle}?`,
    "Core idea",
    "Beginner approach",
    "Common exam pattern",
    "How to solve faster",
  ];

  const explanations = [
    `${topicTitle} is a bank-exam favorite because it tests concept clarity, speed, and the ability to spot the right rule quickly.`,
    profile.coreIdea,
    `A beginner should first read the question, identify the known data, and choose the shortest valid method instead of a long calculation.`,
    `In prelims and mains, ${topicTitle.toLowerCase()} questions usually appear as direct MCQs, mixed reasoning, or calculation-based traps.`,
    `The best speed strategy is to recognize the topic pattern, write the shortest relation, and verify the answer once at the end.`,
  ];

  return headings.map((heading, index) => ({
    heading,
    explanation: index === 0 ? `${overview} ${explanations[index]}` : explanations[index],
    examples: profile.examples.slice(index, index + 2).length > 0 ? profile.examples.slice(index, index + 2) : profile.examples,
  }));
}

function buildQuestions(topicTitle: string, profile: CategoryProfile): StructuredQuestion[] {
  const templates = [
    {
      question: `What should a beginner focus on first in ${topicTitle}?`,
      difficulty: "Easy",
      explanation: `Begin with the rule that best matches the question type, then move step by step.`,
    },
    {
      question: `Which method usually saves the most time in ${topicTitle} questions?`,
      difficulty: "Easy",
      explanation: `A direct rule or structure is usually faster than a long trial-and-error method.`,
    },
    {
      question: `What is the safest approach when ${topicTitle} questions look lengthy?`,
      difficulty: "Easy",
      explanation: `Break the problem into smaller parts and keep the working neat.`,
    },
    {
      question: `Which habit improves accuracy in ${topicTitle}?`,
      difficulty: "Medium",
      explanation: `Neat step-by-step working reduces the chances of missing a clue or sign.`,
    },
    {
      question: `What should you do before finalizing an answer in ${topicTitle}?`,
      difficulty: "Medium",
      explanation: `A quick verification against the given clue is the best final check.`,
    },
    {
      question: `Which option best describes the main exam strategy for ${topicTitle}?`,
      difficulty: "Medium",
      explanation: `Use the shortest valid method and avoid adding unnecessary steps.`,
    },
    {
      question: `How should you handle mixed or tricky ${topicTitle} questions?`,
      difficulty: "Hard",
      explanation: `Structure the information first, then solve using the standard rule and verify the result.`,
    },
    {
      question: `What is the best way to reduce errors in ${topicTitle} practice sets?`,
      difficulty: "Hard",
      explanation: `Repetition, structured working, and final verification are the safest combination.`,
    },
    {
      question: `Which technique is most useful when options are close in ${topicTitle}?`,
      difficulty: "Hard",
      explanation: `The best answer comes from applying the exact rule, not from rough guessing.`,
    },
  ];

  return templates.map((item, index) => {
    const correctAnswer = profile.answerChoices[0];
    const options = rotateOptions(correctAnswer, profile.answerChoices.slice(1), index);
    return q(item.question, options, correctAnswer, item.explanation, item.difficulty, topicTitle);
  });
}

function buildPracticeSet(topicTitle: string, profile: CategoryProfile) {
  const pool = buildQuestions(topicTitle, profile);

  return {
    easy: pool.slice(0, 3),
    medium: pool.slice(3, 6),
    hard: pool.slice(6, 9),
  };
}

export function createAutoStudyContent(subjectTitle: string, topicTitle: string, overview: string): TopicStudyContent {
  const category = inferCategory(subjectTitle, topicTitle);
  const profile = getProfile(category, topicTitle, overview);
  const theorySection = buildTheory(topicTitle, overview, profile);
  const importantConcepts = buildConcepts(topicTitle, category, profile);
  const practiceQuestions = buildPracticeSet(topicTitle, profile);
  const topicTest = buildQuestions(topicTitle, profile).concat(buildQuestions(`${topicTitle} practice`, profile));

  return {
    topicInformation: {
      title: topicTitle,
      description: `${overview} ${profile.coreIdea}`,
      difficultyLevel: profile.difficultyLevel,
      estimatedStudyTime: profile.estimatedStudyTime,
    },
    theorySection,
    importantConcepts,
    shortcutTricks: profile.shortcuts,
    quickRevisionNotes: profile.quickNotes,
    formulaBox: profile.formulas,
    commonMistakes: profile.mistakes,
    previousYearQuestions: buildQuestions(topicTitle, profile),
    practiceQuestions,
    topicTest,
  };
}
