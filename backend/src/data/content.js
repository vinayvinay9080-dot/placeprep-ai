export const aptitudeQuestions = [
  {id:'apt1',category:'Quantitative',difficulty:'Beginner',question:'If a train travels 180 km in 3 hours, what is its average speed?',options:['40 km/h','50 km/h','60 km/h','70 km/h'],answer:2,explanation:'Speed = distance/time = 180/3 = 60 km/h.'},
  {id:'apt2',category:'Quantitative',difficulty:'Intermediate',question:'A shopkeeper gives 20% discount on ₹1,250. What is the selling price?',options:['₹950','₹1,000','₹1,050','₹1,100'],answer:1,explanation:'Discount = ₹250, so selling price = ₹1,250 − ₹250 = ₹1,000.'},
  {id:'apt3',category:'Logical Reasoning',difficulty:'Beginner',question:'Find the next number: 2, 6, 12, 20, 30, ?',options:['36','40','42','44'],answer:2,explanation:'Differences increase by 2: +4,+6,+8,+10,+12. Next is 42.'},
  {id:'apt4',category:'Logical Reasoning',difficulty:'Advanced',question:'All engineers are problem solvers. Some problem solvers are artists. Which conclusion definitely follows?',options:['All engineers are artists','Some engineers are artists','No engineer is an artist','None of these definitely follows'],answer:3,explanation:'The overlap between engineers and artists is not guaranteed.'},
  {id:'apt5',category:'Verbal Ability',difficulty:'Beginner',question:'Choose the synonym of “rapid”.',options:['Slow','Fast','Weak','Late'],answer:1,explanation:'Rapid means fast or quick.'},
  {id:'apt6',category:'Verbal Ability',difficulty:'Intermediate',question:'Choose the correctly spelled word.',options:['Occured','Occurred','Ocured','Occurrred'],answer:1,explanation:'Occurred is the correct spelling.'},
  {id:'apt7',category:'Data Interpretation',difficulty:'Intermediate',question:'Sales were 40, 50 and 60 units in three months. What is the average monthly sale?',options:['45','48','50','55'],answer:2,explanation:'(40+50+60)/3 = 50.'},
  {id:'apt8',category:'Data Interpretation',difficulty:'Advanced',question:'A value increases from 80 to 100. What is the percentage increase?',options:['20%','25%','30%','15%'],answer:1,explanation:'Increase = 20. Percentage = 20/80 × 100 = 25%.'}
];

export const technicalQuestions = [
  ['Python','Beginner','What is the difference between a list and a tuple in Python?','Lists are mutable and use square brackets. Tuples are immutable and usually use parentheses, making them safer for fixed data.'],
  ['Python','Intermediate','What are decorators in Python?','Decorators wrap a function to add behaviour before or after it runs, without changing the original function code.'],
  ['Java','Beginner','What is JVM?','Java Virtual Machine runs Java bytecode, making Java platform independent.'],
  ['Java','Intermediate','Difference between abstract class and interface?','An abstract class can contain state and concrete methods. An interface mainly defines a contract; modern Java interfaces can also have default and static methods.'],
  ['C','Beginner','What is a pointer in C?','A pointer stores the memory address of another variable.'],
  ['C++','Intermediate','What is polymorphism?','Polymorphism lets one interface represent different implementations, commonly through virtual functions and overriding.'],
  ['DSA','Beginner','What is time complexity?','It describes how running time grows as input size grows, commonly written using Big-O notation.'],
  ['DSA','Advanced','When would you use a hash map instead of a balanced tree?','Use a hash map for average O(1) lookup when ordering is not needed. Use a balanced tree when sorted order or range queries matter.'],
  ['DBMS','Beginner','What is normalization?','Normalization organizes tables to reduce redundancy and improve data integrity.'],
  ['SQL','Intermediate','Difference between WHERE and HAVING?','WHERE filters rows before grouping. HAVING filters groups after GROUP BY and aggregate functions.'],
  ['Operating Systems','Intermediate','What is a deadlock?','A deadlock occurs when processes wait forever for resources held by each other.'],
  ['Computer Networks','Beginner','Difference between TCP and UDP?','TCP is reliable and connection-oriented. UDP is faster, connectionless and does not guarantee delivery.'],
  ['OOP','Beginner','What are the four pillars of OOP?','Encapsulation, abstraction, inheritance and polymorphism.'],
  ['Software Engineering','Intermediate','What is Agile development?','Agile delivers software in small iterations with continuous feedback, planning and improvement.']
].map(([topic,difficulty,question,answer],i)=>({id:`tech${i+1}`,topic,difficulty,question,answer}));

export const codingProblems = [
  {id:'code1',title:'Reverse a String',difficulty:'Beginner',languages:['Python','Java','C','C++'],description:'Read a string and print it in reverse order.',sampleInput:'vinay',sampleOutput:'yaniv',hint:'Traverse from the last character to the first.',solution:'Python: print(input()[::-1])',explanation:'Slicing with step -1 reverses the string.'},
  {id:'code2',title:'Check Prime Number',difficulty:'Beginner',languages:['Python','Java','C','C++'],description:'Check whether a given number is prime.',sampleInput:'17',sampleOutput:'Prime',hint:'Check divisors only up to square root of n.',solution:'Loop i from 2 to int(n**0.5); if n%i==0, not prime.',explanation:'If no divisor exists up to √n, the number is prime.'},
  {id:'code3',title:'Two Sum',difficulty:'Intermediate',languages:['Python','Java','C++'],description:'Find indices of two numbers that add up to a target.',sampleInput:'[2,7,11,15], target=9',sampleOutput:'[0,1]',hint:'Store seen numbers in a hash map.',solution:'For each x, check whether target-x was seen before.',explanation:'Hash map gives O(n) average time.'},
  {id:'code4',title:'Longest Substring Without Repeating Characters',difficulty:'Advanced',languages:['Python','Java','C++'],description:'Find the length of the longest substring with all unique characters.',sampleInput:'abcabcbb',sampleOutput:'3',hint:'Use a sliding window and last-seen positions.',solution:'Move right pointer; when a repeat appears, move left pointer past its previous index.',explanation:'Sliding window solves it in O(n) time.'}
];

export const companies = ['TCS','Infosys','Wipro','Accenture','Cognizant','Capgemini','Amazon','Google','Microsoft'].map(name=>({
  name,
  stages:['Online aptitude / coding assessment','Technical interview','Managerial or HR interview'],
  aptitude:'Practice quantitative aptitude, logical reasoning, verbal ability and data interpretation with a timer.',
  technical: name==='Amazon'||name==='Google'||name==='Microsoft' ? 'Focus deeply on DSA, problem solving, OOP, DBMS, OS and system-design basics.' : 'Revise one programming language, DSA basics, OOP, DBMS, SQL, OS and your projects.',
  coding: name==='Amazon'||name==='Google'||name==='Microsoft' ? 'Solve medium/hard DSA problems and explain time and space complexity clearly.' : 'Practice arrays, strings, patterns, searching, sorting and basic DSA.',
  hr:'Prepare self-introduction, strengths, weaknesses, project explanation, relocation and why you want to join the company.',
  note:'General preparation guidance only. Recruitment patterns can change and no question is guaranteed.'
}));

export const interviewBank = {
  HR:['Tell me about yourself.','Why should we hire you?','What are your strengths and weaknesses?','Where do you see yourself in five years?'],
  Technical:['Explain OOP with a real-life example.','What happens when you type a URL in a browser?','Difference between SQL and NoSQL databases?','Explain your best project and your role in it.'],
  Coding:['How would you find duplicates in an array efficiently?','Explain binary search and its complexity.','How do you approach a coding problem you have never seen?','Difference between stack and queue?'],
  Communication:['Explain a technical topic to a non-technical person.','Describe a time you worked in a team.','How do you handle disagreement in a group project?','Give a one-minute introduction of your project.']
};
