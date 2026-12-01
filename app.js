const STORAGE_KEY = "lifeos-learning-v1";
const CLOUD_CONFIG_KEY = "lifeos-learning-cloud-v1";
const LOCAL_UPDATED_KEY = "lifeos-learning-updated-v1";
const DEFAULT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz6cZkVwYH-QPaoYjamsvN3MUcnasrK70ccdTQ3B4MeNzB_9RCuUPvfDmLMs7mR700s/exec";
const TRACKS = [
  {id:"python",name:"Python foundations",desc:"Python from first script to a tested finance CLI",icon:"⌘"},
  {id:"database",name:"SQL & databases",desc:"SQL, PostgreSQL, data modelling and ORM",icon:"▤"},
  {id:"backend",name:"Backend engineering",desc:"HTTP, REST, FastAPI, security and testing",icon:"⌁"},
  {id:"frontend",name:"Frontend engineering",desc:"HTML, CSS, JavaScript, TypeScript and Angular",icon:"◫"},
  {id:"ai",name:"Applied AI engineering",desc:"LLMs, prompts, tools, embeddings and RAG",icon:"✧"},
  {id:"engineering",name:"Professional engineering",desc:"Testing, Docker, deployment and architecture",icon:"⚙"}
];
const CURRICULUM = [
["python","Python setup, terminal and editor","Install Python 3 and VS Code, select the interpreter, use the integrated terminal, run a script, and understand the edit-run-debug cycle.",["Install Python and verify python --version","Install the VS Code Python extension and select the interpreter","Create lifeos_finance/main.py and run it from the terminal"]],
["python","Variables, names and core data types","Use assignment and clear naming; distinguish int, float, str, bool and None; inspect values with type(); convert input deliberately. For money, start with integer cents rather than binary float.",["Create income_cents, expense_cents and description variables","Print each value and inspect its type","Convert a text amount to cents and reject a malformed value"]],
["python","Arithmetic, comparisons and boolean logic","Use arithmetic and operator precedence for balances; compare values; combine conditions with and, or and not; understand equality versus assignment.",["Calculate remaining budget from integer cents","Check whether a budget is exceeded using comparisons","Test zero, exact-limit and over-limit cases"]],
["python","Input, validation and conditional branches","Read text with input(); convert and validate it; use if/elif/else and guard clauses so invalid amounts never enter the transaction list.",["Ask for transaction type and amount","Accept only income or expense and positive amounts","Show a clear message for invalid input"]],
["python","For loops, while loops and control flow","Use for and range() to process a known collection; use while for a repeating menu; control flow with break/continue and avoid infinite loops.",["Build a menu that repeats until the user chooses Exit","Use for to total a list of sample expenses","Handle an empty list and an Exit choice"]],
["python","Lists, indexing, slicing and mutability","Create ordered transaction collections; use indexes, slices, append(), remove(), len() and membership checks; understand mutation and shallow copies.",["Store several transaction descriptions in a list","Add and remove one item and inspect the changed list","Display the newest three entries with slicing"]],
["python","Dictionaries, tuples and sets","Model a transaction as key-value data; use get() safely; use tuples for fixed pairs and sets for unique categories; choose a collection based on its job.",["Represent one transaction with amount, type, category and date keys","Read optional values with dict.get()","Build a unique set of expense categories"]],
["python","Functions, parameters and return values","Define small functions, pass inputs explicitly, return results instead of printing inside calculations, and add short docstrings.",["Write add_transaction() that returns a transaction record","Write calculate_balance() that returns a number","Call both functions with multiple inputs"]],
["python","Function arguments, scope and decomposition","Use positional, keyword and default arguments; understand local scope; avoid hidden global state; decompose a long workflow into testable steps.",["Add a default category parameter","Call a function using keyword arguments","Pass the transaction list into a function instead of using a global"]],
["python","Strings, formatting and dates","Clean text with strip()/casefold(); format output with f-strings; use datetime.date and ISO dates; distinguish display formatting from stored values.",["Reject blank descriptions after stripping whitespace","Format a readable income/expense row with an f-string","Store today's date in YYYY-MM-DD format"]],
["python","Files, paths and CSV basics","Use pathlib.Path and context managers; understand text encoding; read and write a small CSV; distinguish file paths from file contents.",["Create a data folder with pathlib","Write and read a sample transaction CSV using newline-safe file handling","Handle a missing data file without losing the session"]],
["python","JSON serialisation and persistence","Convert dictionaries/lists with json.dump()/json.load(); use UTF-8; keep JSON-safe primitive values; detect malformed or missing saved data.",["Save the transaction list to transactions.json","Load it when the finance CLI starts","Verify saved data survives closing and reopening the program"]],
["python","Exceptions and useful error messages","Handle expected ValueError and OSError cases; use try/except/else/finally appropriately; avoid broad silent catches; keep validation close to input.",["Catch an invalid amount conversion and explain the expected format","Handle missing or unreadable JSON files","Do not catch Exception just to continue with fake data"]],
["python","Classes, objects and dataclasses","Understand class versus instance, __init__, attributes and methods; use a dataclass for a simple transaction record; create objects from validated input.",["Define a Transaction dataclass","Create two Transaction objects and inspect their fields","Convert a transaction to and from a JSON-compatible dictionary"]],
["python","Composition, responsibilities and invariants","Give each class one responsibility; compose a FinanceManager from transaction data; protect rules such as positive amounts and valid transaction types.",["Create a FinanceManager that owns a list of transactions","Move balance calculation into a clear method","Reject invalid transaction records at the boundary"]],
["python","Modules, imports and virtual environments","Separate code into modules; use absolute imports; create and activate a venv; install dependencies in that environment; understand __name__ == '__main__'.",["Create models.py, finance.py and main.py","Create and activate .venv, then run the app with its interpreter","Keep startup code behind the main guard"]],
["python","Comprehensions, sorting and algorithm basics","Use readable list/dict comprehensions; sort with a key; choose list, set or dictionary for a lookup; estimate simple O(1), O(n) and O(n log n) operations.",["Filter expenses by category with a list comprehension","Sort transactions newest-first using a key","Explain why category membership is faster in a set than scanning a list"]],
["python","Debugging, assertions and automated tests","Use breakpoints and the debugger; write focused pytest tests; test normal, boundary and invalid cases; separate test code from application code.",["Set a breakpoint in balance calculation and inspect values","Test income, expenses, empty data and invalid amounts","Run pytest and fix a deliberately introduced calculation bug"]],
["python","Git basics and safe checkpoints","Track source changes with status, diff, add and commit; use a clear commit message; avoid committing .venv, local data or secrets.",["Initialize Git in the finance project","Add a .gitignore for .venv and local transaction data","Commit a working milestone and inspect git diff"]],
["python","LifeOS Finance CLI: integrate and explain","Combine validated input, functions/classes, collections, JSON persistence and tests into a small command-line finance feature; explain its data flow and trade-offs.",["Add and list income/expense transactions","Calculate balance and totals by category correctly","Persist and reload JSON; run tests; explain input-to-storage flow"]],
["database","Relational database concepts","Understand tables, rows, columns, keys and relationships.",["Sketch a transaction table","Identify primary key fields","Explain why data is relational"]],
["database","SQL SELECT and filtering","Retrieve rows with WHERE, ORDER BY and LIMIT.",["Query transactions by category","Sort newest first","Filter a date range"]],
["database","INSERT, UPDATE and DELETE","Modify data safely with SQL.",["Insert a transaction","Update its category","Delete a test record"]],
["database","Aggregation and grouping","Use COUNT, SUM, AVG and GROUP BY.",["Calculate total expenses","Group spending by category","Find the largest transaction"]],
["database","Joins and relationships","Connect users, accounts, categories and transactions.",["Write an INNER JOIN","Compare LEFT JOIN results","Explain one-to-many relationships"]],
["database","Subqueries and CTEs","Break complex queries into readable steps.",["Write a subquery for above-average spend","Create a CTE for monthly totals","Explain when a CTE helps"]],
["database","Database design and normalisation","Reduce duplication and model data correctly.",["Design users and accounts tables","Separate categories from transactions","Explain first three normal forms"]],
["database","PostgreSQL setup","Install PostgreSQL and use a database client.",["Create lifeos database","Connect with a database client","Create a test table"]],
["database","Constraints and indexes","Protect data integrity and understand index trade-offs.",["Add NOT NULL and CHECK constraints","Create a foreign key","Explain when an index helps"]],
["database","Transactions and ACID","Understand commit, rollback and consistency.",["Run a transaction","Demonstrate rollback","Explain ACID properties"]],
["database","Python database connectivity","Connect Python to PostgreSQL safely.",["Install a PostgreSQL driver","Connect using environment variables","Run a parameterised query"]],
["database","SQLAlchemy models","Map Python classes to database tables.",["Create Account model","Create Transaction model","Generate tables locally"]],
["database","ORM relationships and migrations","Manage related records and schema evolution.",["Connect account and transaction models","Add a schema field","Learn migration workflow"]],
["database","Finance Manager v2","Move the tracker from JSON to PostgreSQL.",["Persist transactions in PostgreSQL","Add account and category filters","Test totals against sample data"]],
["backend","HTTP fundamentals","Understand requests, responses, headers and status codes.",["Inspect a browser network request","Explain GET and POST","Identify 200, 400, 401 and 404"]],
["backend","REST API design","Design resources, routes and request methods.",["Design transaction endpoints","Choose appropriate HTTP methods","Write example request/response JSON"]],
["backend","FastAPI setup","Create a Python API project and run a development server.",["Install FastAPI and server","Create health endpoint","Open interactive API docs"]],
["backend","Pydantic validation","Validate request and response structures.",["Create transaction schema","Reject invalid amount","Return a typed response"]],
["backend","CRUD endpoints","Implement create, read, update and delete endpoints.",["Create POST transaction","Create GET transaction list","Implement update and delete"]],
["backend","SQLAlchemy in FastAPI","Connect routes and services to the database.",["Create database dependency","Persist a transaction through API","Handle database errors"]],
["backend","Layered backend architecture","Separate routers, schemas, models and services.",["Create module folders","Move business rules into service","Keep route handlers small"]],
["backend","Authentication fundamentals","Understand sessions, tokens, password hashing and access control.",["Compare session and token auth","Hash a sample password","Explain authentication vs authorisation"]],
["backend","Secure user-owned data","Ensure users can only access their own records.",["Add user ownership to a query","Test cross-user access rejection","Avoid exposing secrets"]],
["backend","Tasks and reminder APIs","Create task, due date and reminder resources.",["Create task model and schema","Implement task CRUD","Validate due dates"]],
["backend","API testing with pytest","Test routes, services and edge cases.",["Write a successful API test","Test invalid input","Test unauthorised access"]],
["backend","Backend milestone review","Review design, errors, documentation and API behaviour.",["Document core endpoints","Run the full backend test suite","Explain request-to-database flow"]],
["frontend","HTML semantic structure","Understand semantic HTML, forms and accessibility.",["Build a semantic page shell","Create accessible form labels","Use headings in logical order"]],
["frontend","CSS layout fundamentals","Learn box model, flexbox, grid and responsive units.",["Create a dashboard layout","Use CSS grid for cards","Make a narrow-screen layout"]],
["frontend","JavaScript fundamentals","Understand variables, types, functions, arrays and objects.",["Create a transaction object","Filter an array of transactions","Write reusable functions"]],
["frontend","DOM and browser events","Update page content and handle user interactions.",["Add a transaction form","Render a transaction list","Validate a form submission"]],
["frontend","Async JavaScript and fetch","Understand promises, async/await and HTTP calls.",["Fetch data from a test API","Handle loading and error states","Explain promise resolution"]],
["frontend","TypeScript fundamentals","Learn types, interfaces, unions and generics basics.",["Define Transaction interface","Type a function parameter","Model API response types"]],
["frontend","Angular project and components","Understand Angular project structure and components.",["Create Angular app","Build navigation component","Build dashboard component"]],
["frontend","Angular templates and data binding","Use interpolation, property and event binding.",["Render a transaction list","Handle a button event","Use conditional display"]],
["frontend","Services and dependency injection","Move reusable logic into injectable services.",["Create FinanceService","Inject service into component","Explain dependency injection"]],
["frontend","Routing and navigation","Build a multi-screen single-page application.",["Create finance route","Create shopping route","Add navigation links"]],
["frontend","Reactive forms and validation","Build structured forms with validation rules.",["Create expense form","Add required and numeric validators","Display validation messages"]],
["frontend","HttpClient and API integration","Connect Angular to FastAPI.",["Load transactions from API","Submit a new transaction","Handle API errors"]],
["frontend","Responsive LifeOS dashboard","Integrate core modules and adapt layout to mobile.",["Build summary cards","Add responsive navigation","Test on phone-sized viewport"]],
["ai","AI, ML and LLM foundations","Understand AI vs ML vs deep learning vs LLMs.",["Explain tokens and context window","Describe model input and output","Identify limitations of LLMs"]],
["ai","LLM API integration","Call one model provider from a secure backend.",["Store API key in environment variable","Send a simple prompt","Handle rate limits and errors"]],
["ai","Prompt engineering","Write clear system instructions and task prompts.",["Create expense categorisation prompt","Compare vague and precise prompts","Test edge cases"]],
["ai","Structured outputs","Ask the model for validated JSON-shaped responses.",["Define expected response schema","Parse and validate model output","Handle invalid structured output"]],
["ai","Context and conversation state","Manage relevant history without sending everything.",["Build a simple conversation history","Limit context size","Explain token and cost trade-offs"]],
["ai","Tool and function calling","Let the model request controlled application functions.",["Define add-expense tool schema","Validate tool arguments","Separate tool request from execution"]],
["ai","Human approval workflow","Require confirmation before changing important data.",["Show proposed transaction preview","Approve or reject an action","Record an audit entry"]],
["ai","AI finance insights","Summarise user-approved financial records.",["Generate category summary","Compare two periods","Check arithmetic in backend"]],
["ai","AI task assistant","Convert natural language into structured task drafts.",["Parse a task request","Ask clarification when date is unclear","Confirm before saving"]],
["ai","AI evaluation and safety","Measure quality, detect hallucination and protect data.",["Create a small prompt test set","Check answer against source data","Prevent untrusted text from issuing actions"]],
["ai","Shopping data and external APIs","Understand third-party APIs and permitted product feeds.",["Model product and merchant data","Store manually entered price","Document source and timestamp"]],
["ai","Price comparison and alerts","Compare total costs and notify on target price.",["Calculate price plus shipping","Store price history","Test target-price alert logic"]],
["ai","Savings and reward engine","Create transparent rules for goals and rewards.",["Calculate monthly savings target","Award points for a milestone","Prevent reward overspending"]],
["ai","AI purchase recommendations","Combine budget, goal and price context for suggestions.",["Prepare relevant context","Generate reasoned options","Label suggestions as non-guaranteed"]],
["ai","AI assistant integration review","Connect chat, insights and approved tools.",["Test finance questions","Test task creation flow","Review permissions and logs"]],
["frontend","Angular finance module","Build complete finance screens.",["Create transaction table","Create income and expense forms","Display category totals"]],
["frontend","Angular savings and rewards","Build goal progress and reward screens.",["Create savings goal form","Display progress indicator","Show earned milestones"]],
["frontend","Angular shopping module","Build wishlist and price comparison screens.",["Add product to wishlist","Compare merchant prices","Show price history"]],
["frontend","Angular tasks and learning modules","Build task and learning progress screens.",["Create and complete tasks","Display learning roadmap","Track learning session status"]],
["frontend","AI chat interface","Connect chat UI to backend AI endpoints.",["Build chat history view","Show pending action confirmation","Display AI errors clearly"]],
["frontend","Mobile responsive polish","Improve accessibility, layout and navigation.",["Test small mobile width","Check keyboard navigation","Fix overflow and form layout"]],
["engineering","Document upload and extraction","Accept files safely and extract PDF text.",["Validate file type and size","Extract text from sample PDF","Store document metadata"]],
["engineering","Embeddings and vector search","Understand vectors, similarity and semantic retrieval.",["Create embeddings for sample chunks","Store vectors in pgvector","Run a similarity query"]],
["engineering","RAG pipeline","Retrieve relevant chunks and ground model responses.",["Split document into chunks","Retrieve relevant passages","Answer with source references"]],
["engineering","Testing and security review","Test critical paths and review application security.",["Test user data isolation","Test malformed file upload","Review secrets and permissions"]],
["engineering","Docker and deployment","Package the application and deploy a demo safely.",["Write a Dockerfile","Run services with Compose","Document deployment and environment setup"]],
["engineering","Portfolio and interview walkthrough","Explain architecture, trade-offs and lessons learned.",["Write project README","Create architecture diagram","Practise a five-minute project explanation"]]
];
const PYTHON_LESSON_GUIDE = {
  1:{build:"Create the finance CLI project folder and a runnable main.py entry point.",resources:[["Install Python on Windows","https://www.python.org/downloads/windows/"],["Python in Visual Studio Code","https://code.visualstudio.com/docs/python/python-tutorial"]]},
  2:{build:"Print a LifeOS Finance welcome screen and define the first transaction fields in cents.",resources:[["Python tutorial: using the interpreter","https://docs.python.org/3/tutorial/interpreter.html"],["Python tutorial: numbers, strings and lists","https://docs.python.org/3/tutorial/introduction.html"]]},
  3:{build:"Calculate and display a correct current balance from sample income and expense amounts.",resources:[["Python tutorial: more control flow tools and expressions","https://docs.python.org/3/tutorial/controlflow.html"],["Floating-point arithmetic limitations","https://docs.python.org/3/tutorial/floatingpoint.html"]]},
  4:{build:"Add an income/expense entry flow that rejects blank descriptions and invalid amounts.",resources:[["Python tutorial: input and output","https://docs.python.org/3/tutorial/inputoutput.html"],["Python tutorial: if statements","https://docs.python.org/3/tutorial/controlflow.html#if-statements"]]},
  5:{build:"Build a repeating finance menu with Add, List, Summary and Exit options.",resources:[["Python tutorial: for and while loops","https://docs.python.org/3/tutorial/controlflow.html#for-statements"],["Python tutorial: break and continue","https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements"]]},
  6:{build:"Keep transactions in a list and show the newest entries in the transaction log.",resources:[["Python tutorial: lists","https://docs.python.org/3/tutorial/introduction.html#lists"],["Python tutorial: list methods","https://docs.python.org/3/tutorial/datastructures.html#more-on-lists"]]},
  7:{build:"Store each transaction as structured fields and maintain unique spending categories.",resources:[["Python tutorial: dictionaries","https://docs.python.org/3/tutorial/datastructures.html#dictionaries"],["Python tutorial: sets and tuples","https://docs.python.org/3/tutorial/datastructures.html#sets"]]},
  8:{build:"Implement reusable add_transaction() and calculate_balance() functions.",resources:[["Python tutorial: defining functions","https://docs.python.org/3/tutorial/controlflow.html#defining-functions"],["Python tutorial: return values","https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions"]]},
  9:{build:"Pass finance data into functions explicitly and add an optional default category.",resources:[["Python tutorial: default argument values","https://docs.python.org/3/tutorial/controlflow.html#default-argument-values"],["Python tutorial: keyword arguments","https://docs.python.org/3/tutorial/controlflow.html#keyword-arguments"]]},
  10:{build:"Show tidy transaction descriptions, currency text and ISO-formatted transaction dates.",resources:[["Python tutorial: string methods and formatting","https://docs.python.org/3/tutorial/stdlib.html#string-services"],["datetime module reference","https://docs.python.org/3/library/datetime.html"]]},
  11:{build:"Add a CSV export/import option so finance records can be inspected outside the app.",resources:[["Python tutorial: reading and writing files","https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"],["pathlib reference","https://docs.python.org/3/library/pathlib.html"],["csv module reference","https://docs.python.org/3/library/csv.html"]]},
  12:{build:"Save transactions to transactions.json and restore them on the next app launch.",resources:[["json module reference","https://docs.python.org/3/library/json.html"],["Python tutorial: JSON serialisation","https://docs.python.org/3/tutorial/inputoutput.html#saving-structured-data-with-json"]]},
  13:{build:"Show a helpful recovery message when saved transaction data is missing or invalid.",resources:[["Python tutorial: errors and exceptions","https://docs.python.org/3/tutorial/errors.html"],["Built-in exception types","https://docs.python.org/3/library/exceptions.html"]]},
  14:{build:"Represent a validated finance record with a Transaction dataclass.",resources:[["Python tutorial: classes","https://docs.python.org/3/tutorial/classes.html"],["dataclasses reference","https://docs.python.org/3/library/dataclasses.html"]]},
  15:{build:"Create a FinanceManager that owns transactions and enforces balance rules.",resources:[["Python tutorial: class and instance variables","https://docs.python.org/3/tutorial/classes.html#class-and-instance-variables"],["Python tutorial: inheritance and composition patterns","https://docs.python.org/3/tutorial/classes.html#inheritance"]]},
  16:{build:"Split the finance app into models.py, finance.py and main.py and run it inside .venv.",resources:[["Python tutorial: modules","https://docs.python.org/3/tutorial/modules.html"],["venv reference","https://docs.python.org/3/library/venv.html"],["Python packaging: installing packages","https://packaging.python.org/en/latest/tutorials/installing-packages/"]]},
  17:{build:"Add a category spending report using readable filtering, sorting and lookup structures.",resources:[["Python tutorial: list comprehensions","https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions"],["Python tutorial: data structures","https://docs.python.org/3/tutorial/datastructures.html"]]},
  18:{build:"Add automated tests for balance, validation, category totals and JSON persistence.",resources:[["pytest: getting started","https://docs.pytest.org/en/stable/getting-started.html"],["VS Code: Python testing","https://code.visualstudio.com/docs/python/testing"],["VS Code: Python debugging","https://code.visualstudio.com/docs/python/debugging"]]},
  19:{build:"Create a safe Git checkpoint for the tested CLI without committing .venv or personal data.",resources:[["Git: first-time setup and basic workflow","https://git-scm.com/docs/gittutorial"],["VS Code: source control","https://code.visualstudio.com/docs/sourcecontrol/overview"]]},
  20:{build:"Finish a tested, modular Finance CLI and explain how input becomes validated, saved data.",resources:[["The Python tutorial","https://docs.python.org/3/tutorial/index.html"],["Python standard library reference","https://docs.python.org/3/library/index.html"]]}
};
const PYTHON_BUILD_STEPS = {
  1:["Create the lifeos_finance project folder","Create main.py inside the folder","Run main.py from the VS Code terminal"],
  2:["Add description and amount variables to main.py","Represent money using integer cents","Print the values and verify their types"],
  3:["Add sample income and expense amounts","Calculate the balance in cents","Check zero, exact-budget and over-budget cases"],
  4:["Ask for a transaction type and amount","Reject blank descriptions and invalid amounts","Show a clear validation message"],
  5:["Add an Add, List, Summary and Exit menu","Keep the menu running until Exit is chosen","Try each menu option from the terminal"],
  6:["Store transactions in a list","Add and remove a transaction","Display the newest three transactions"],
  7:["Represent each transaction with named fields","Read optional category values safely","Keep expense categories unique"],
  8:["Create add_transaction()","Create calculate_balance()","Call each function with more than one example"],
  9:["Pass the transaction list into functions","Add a default transaction category","Test the functions without global state"],
  10:["Reject descriptions containing only spaces","Format transaction rows with readable currency","Store transaction dates in YYYY-MM-DD format"],
  11:["Create a data folder with pathlib","Export and import sample transactions as CSV","Handle a missing CSV file with a useful message"],
  12:["Save transactions to transactions.json","Load saved transactions when the CLI starts","Restart the CLI and confirm saved data returns"],
  13:["Handle invalid amount input with ValueError","Handle missing or unreadable saved data","Show errors without silently substituting fake data"],
  14:["Define a Transaction dataclass","Create and inspect two transaction objects","Convert a transaction to and from a JSON-ready dictionary"],
  15:["Create a FinanceManager class","Move balance calculation into the manager","Reject invalid transaction records"],
  16:["Create models.py, finance.py and main.py","Create and activate a project virtual environment","Run the app through its selected interpreter"],
  17:["Filter expenses by category","Sort transactions newest-first","Add a readable category spending report"],
  18:["Test balance and transaction validation","Test empty data and JSON persistence","Run pytest and fix any failing cases"],
  19:["Initialize Git in the finance project","Ignore .venv and private transaction data","Commit a working milestone and inspect the diff"],
  20:["Connect transaction entry, summaries and persistence","Run the full test suite","Explain how input becomes validated, saved data"]
};
function syncPythonBuildTasks(){
  state.projectTasks=Array.isArray(state.projectTasks)?state.projectTasks:[];
  state.lessons.filter(lesson=>lesson.track==="python"&&PYTHON_BUILD_STEPS[lesson.order]).forEach(lesson=>{
    let task=state.projectTasks.find(item=>item.linkedLessonId===lesson.id);
    const legacyDone=!!task&&!task.source&&task.status==="Done"&&!Array.isArray(task.buildSteps);
    if(!task){
      task={id:`build-${lesson.id}`,name:`Python ${lesson.order}: ${lesson.title}`,module:"Finance",linkedLessonId:lesson.id,source:"learning",status:"To do",buildSteps:[]};
      state.projectTasks.push(task);
    }
    task.name=`Python ${lesson.order}: ${lesson.title}`;
    task.module="Finance";
    task.source="learning";
    task.status=lesson.status==="completed"?"Done":"To do";
    task.learningCompletedAt=lesson.status==="completed"?(lesson.completedAt||todayISO()):null;
    const savedSteps=Array.isArray(task.buildSteps)?task.buildSteps.filter(step=>step&&typeof step==="object"):[];
    task.buildSteps=PYTHON_BUILD_STEPS[lesson.order].map((name,index)=>{
      const id=`step-${lesson.order}-${index+1}`;
      const saved=savedSteps.find(step=>step.id===id);
      return {id,name,done:saved?!!saved.done:legacyDone};
    });
  });
}
const PROJECT_MODULES = [
  ["Finance manager","Transactions, accounts, categories, budgets and reports."],
  ["Savings & rewards","Goals, milestones, reward rules and progress."],
  ["Smart shopping","Wishlist, merchant comparison, price history and alerts."],
  ["AI assistant","Chat, insights, structured outputs and approved actions."],
  ["Tasks & reminders","Tasks, deadlines, recurring reminders and daily planning."],
  ["Learning manager","Skills, roadmap, learning sessions and milestones."],
  ["Document assistant","Receipts, PDF extraction, semantic search and citations."],
  ["Engineering","Testing, deployment, architecture and reliability."]
];
const $ = id => document.getElementById(id);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()+Math.random()));
const todayISO = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const addDays = (iso,n) => { const d=new Date(iso+"T12:00:00"); d.setDate(d.getDate()+n); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const DEFAULT_STUDY_DAYS = [1,3,5];
function nextPreferredDay(date,days){while(!days.includes(new Date(date+"T12:00:00").getDay()))date=addDays(date,1);return date;}
const prettyDate = iso => new Date(iso+"T12:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
const escapeHTML = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function buildInitialLessons(){
  let cursor=todayISO();
  return CURRICULUM.map((x,i)=>{
    cursor=nextPreferredDay(cursor,DEFAULT_STUDY_DAYS);
    const lesson={id:"lesson-"+(i+1),track:x[0],title:x[1],description:x[2],checks:x[3],order:i+1,scheduled:cursor,status:"pending",minutes:0,note:"",completedAt:null,...(x[0]==="python"?PYTHON_LESSON_GUIDE[i+1]:{})};
    cursor=addDays(cursor,1);
    return lesson;
  });
}
function freshState(){return {version:1,lessons:buildInitialLessons(),problems:[],questions:[],projectTasks:[],notes:[],activity:[],calendarBreaks:[],settings:{reminderTime:"21:00",notifications:false,pythonTargetDate:addDays(todayISO(),7),learningDays:DEFAULT_STUDY_DAYS.slice(),schedulePaceApplied:true},createdAt:new Date().toISOString()};}
let state;
try{state=JSON.parse(localStorage.getItem(STORAGE_KEY))||freshState();}catch{state=freshState();}
if(!state.lessons?.length) state=freshState();
function normalizeState(){
  state.calendarBreaks=Array.isArray(state.calendarBreaks)?state.calendarBreaks:[];
  state.projectTasks=Array.isArray(state.projectTasks)?state.projectTasks:[];
  state.settings=state.settings||{};
  if(!state.settings.pythonTargetDate)state.settings.pythonTargetDate=addDays(todayISO(),7);
  const learningDays=Array.isArray(state.settings.learningDays)?[...new Set(state.settings.learningDays.filter(day=>Number.isInteger(day)&&day>=0&&day<=6))]:[];
  state.settings.learningDays=learningDays.length?learningDays.sort((a,b)=>a-b):DEFAULT_STUDY_DAYS.slice();
  if(typeof state.settings.schedulePaceApplied!=="boolean")state.settings.schedulePaceApplied=false;
  state.lessons.forEach(lesson=>{
    if(lesson.track!=="python"||!PYTHON_LESSON_GUIDE[lesson.order])return;
    const curriculum=CURRICULUM[lesson.order-1];
    if(curriculum?.[0]==="python"){
      lesson.title=curriculum[1];
      lesson.description=curriculum[2];
      lesson.checks=curriculum[3];
    }
    Object.assign(lesson,PYTHON_LESSON_GUIDE[lesson.order]);
  });
  syncPythonBuildTasks();
}
normalizeState();
let cloudConfig;
try{cloudConfig=JSON.parse(localStorage.getItem(CLOUD_CONFIG_KEY))||null;}catch{cloudConfig=null;}
function save(){
  syncPythonBuildTasks();
  localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
  localStorage.setItem(LOCAL_UPDATED_KEY,new Date().toISOString());
  renderAll();
  if(cloudConfig?.autoSync){setSyncStatus("Saved locally; cloud sync pending.");queueAutoSync();}
  else setSyncStatus(cloudConfig?"Saved locally. Automatic cloud sync is off.":"Saved in this browser. Connect once for automatic cloud sync.");
}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600);}
function trackName(id){return TRACKS.find(t=>t.id===id)?.name||id;}
function getBuildProgressData(){
  const linked=state.projectTasks.filter(task=>task.source==="learning"&&task.linkedLessonId);
  const custom=state.projectTasks.filter(task=>task.source!=="learning");
  const buildSteps=linked.flatMap(task=>task.buildSteps||[]);
  const completedSteps=buildSteps.filter(step=>step.done).length;
  const completedCustom=custom.filter(task=>task.status==="Done").length;
  const totalImplementation=buildSteps.length+custom.length;
  const completedImplementation=completedSteps+completedCustom;
  const lessonsCompleted=linked.filter(task=>task.status==="Done").length;
  const completedItems=lessonsCompleted+completedImplementation;
  const totalItems=linked.length+totalImplementation;
  const learningCredit=lessonsCompleted*0.1;
  const maxLearningCredit=linked.length*0.1;
  const implementationCredit=totalImplementation?completedImplementation/totalImplementation*(100-maxLearningCredit):0;
  const percent=Math.min(100,Math.round((learningCredit+implementationCredit)*10)/10);
  return {percent,lessonsCompleted,completedSteps,totalSteps:buildSteps.length,remainingSteps:buildSteps.length-completedSteps,custom,totalImplementation,completedImplementation,remainingImplementation:totalImplementation-completedImplementation,completedCustom,completedItems,totalItems};
}
function getBacklog(){return state.lessons.filter(l=>l.status!=="completed"&&l.scheduled<todayISO());}
function nextLesson(){return state.lessons.filter(l=>l.status!=="completed").sort((a,b)=>a.scheduled.localeCompare(b.scheduled)||a.order-b.order)[0];}
function isPlannedBreak(date){return state.calendarBreaks.some(item=>date>=item.start&&date<=item.end);}
function nextLearningDate(date,blockedDates){
  const days=state.settings.learningDays||DEFAULT_STUDY_DAYS;
  while(!days.includes(new Date(date+"T12:00:00").getDay())||isPlannedBreak(date)||blockedDates?.has(date))date=addDays(date,1);
  return date;
}
function nextUnoccupiedLearningDate(date,lessonId){
  const occupied=new Set(state.lessons.filter(lesson=>lesson.status!=="completed"&&lesson.id!==lessonId).map(lesson=>lesson.scheduled));
  return nextLearningDate(date,occupied);
}
function rescheduleBacklog(){
  const backlog=getBacklog().sort((a,b)=>a.order-b.order);
  const backlogIds=new Set(backlog.map(lesson=>lesson.id));
  const occupied=new Set(state.lessons.filter(lesson=>lesson.status!=="completed"&&!backlogIds.has(lesson.id)&&lesson.scheduled>=todayISO()).map(lesson=>lesson.scheduled));
  let cursor=todayISO();
  backlog.forEach(lesson=>{lesson.scheduled=nextLearningDate(cursor,occupied);occupied.add(lesson.scheduled);cursor=addDays(lesson.scheduled,1);});
}
function rescheduleAllUnfinished(){
  const pending=state.lessons.filter(lesson=>lesson.status!=="completed").sort((a,b)=>a.order-b.order);
  let cursor=todayISO();
  pending.forEach(lesson=>{lesson.scheduled=nextLearningDate(cursor);cursor=addDays(lesson.scheduled,1);});
  state.settings.schedulePaceApplied=true;
}
function rescheduleAfterLearningToday(){
  const unfinished=state.lessons.filter(lesson=>lesson.status!=="completed").sort((a,b)=>a.order-b.order);
  let cursor=addDays(todayISO(),1);
  unfinished.forEach(lesson=>{
    lesson.scheduled=nextLearningDate(cursor);
    cursor=addDays(lesson.scheduled,1);
  });
}
function extendUnfinishedSchedule(days){
  const pending=state.lessons.filter(lesson=>lesson.status!=="completed").sort((a,b)=>a.scheduled.localeCompare(b.scheduled)||a.order-b.order);
  let cursor=todayISO();
  pending.forEach(lesson=>{
    const base=lesson.scheduled<todayISO()?todayISO():lesson.scheduled;
    let target=addDays(base,days);
    if(target<cursor)target=cursor;
    lesson.scheduled=nextLearningDate(target);
    cursor=addDays(lesson.scheduled,1);
  });
  state.settings.schedulePaceApplied=true;
}
function addBreak(start,duration){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(start)||start<todayISO())throw new Error("Choose today or a future date for the break.");
  if(!Number.isInteger(duration)||duration<1||duration>30)throw new Error("Choose a break length from 1 to 30 days.");
  const end=addDays(start,duration-1);
  const added={id:uid(),start,end};
  state.calendarBreaks.push(added);
  state.calendarBreaks.sort((a,b)=>a.start.localeCompare(b.start));
  const pending=state.lessons.filter(lesson=>lesson.status!=="completed"&&lesson.scheduled>=start).sort((a,b)=>a.scheduled.localeCompare(b.scheduled)||a.order-b.order);
  let cursor=null;
  pending.forEach(lesson=>{
    let target=addDays(lesson.scheduled,duration);
    if(cursor&&target<cursor)target=cursor;
    lesson.scheduled=nextLearningDate(target);
    cursor=addDays(lesson.scheduled,1);
  });
  return added;
}
let displayedWeekOffset=0;
function validateCloudConfig(url,token){
  let parsed;
  try{parsed=new URL(url);}catch{throw new Error("Enter a valid Apps Script web app URL.");}
  if(parsed.protocol!=="https:"||parsed.hostname!=="script.google.com"||!/^\/macros\/s\/[^/]+\/exec\/?$/.test(parsed.pathname))throw new Error("Use the HTTPS /macros/s/.../exec URL from your Apps Script deployment.");
  if(!token.trim())throw new Error("Enter the private sync token from your Apps Script setup.");
  return {url:parsed.href.replace(/\/$/,""),token:token.trim(),autoSync:!!cloudConfig?.autoSync};
}
function setSyncStatus(message,isError=false){
  const status=$("syncStatus");
  if(status){status.textContent=message;status.classList.toggle("error",isError);}
  const indicator=$("syncIndicator");
  if(!indicator)return;
  indicator.textContent=isError?"Cloud sync issue":/syncing|checking google sheets|uploading/i.test(message)?"Syncing…":/synced|up to date|auto-sync is enabled|automatic cloud sync is enabled/i.test(message)?"Cloud synced":"Saved locally";
  indicator.classList.toggle("error",isError);
}
function syncConfigFromForm(){
  cloudConfig=validateCloudConfig($("appsScriptUrl").value.trim(),$("syncToken").value);
  localStorage.setItem(CLOUD_CONFIG_KEY,JSON.stringify(cloudConfig));
  return cloudConfig;
}
function readCloud(action){
  return new Promise((resolve,reject)=>{
    const callback="lifeosCloudCallback"+Date.now()+Math.floor(Math.random()*100000);
    const script=document.createElement("script");
    const timeout=setTimeout(()=>finish(new Error("Timed out contacting Google Apps Script.")),15000);
    function finish(error,result){clearTimeout(timeout);delete window[callback];script.remove();if(error)reject(error);else resolve(result);}
    window[callback]=result=>{if(!result||result.ok!==true)finish(new Error(result?.error||"Google Apps Script returned an error."));else finish(null,result);};
    const params=new URLSearchParams({action,token:cloudConfig.token,callback});
    script.onerror=()=>finish(new Error("Could not load the Apps Script response. Check the deployment URL and permissions."));
    script.src=cloudConfig.url+"?"+params.toString();
    document.head.appendChild(script);
  });
}
async function postCloud(payload){
  await fetch(cloudConfig.url,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({...payload,token:cloudConfig.token})});
}
function canonicalJSON(value){
  if(Array.isArray(value))return "["+value.map(canonicalJSON).join(",")+"]";
  if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(key=>JSON.stringify(key)+":"+canonicalJSON(value[key])).join(",")+"}";
  return JSON.stringify(value);
}
async function writeCloudState(snapshot){
  await postCloud({action:"writeState",state:snapshot});
  const result=await readCloud("state");
  if(canonicalJSON(result.state)!==canonicalJSON(snapshot))throw new Error("The cloud write could not be verified. Check Apps Script permissions and try again.");
  return result;
}
function persistDownloadedState(downloaded,updatedAt){
  if(!downloaded||!Array.isArray(downloaded.lessons))throw new Error("The cloud does not contain a valid LifeOS learning backup.");
  state=downloaded;
  normalizeState();
  localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
  if(updatedAt)localStorage.setItem(LOCAL_UPDATED_KEY,updatedAt);
  renderAll();
}
let cloudSyncTimer=null,cloudSyncInFlight=false,cloudSyncPending=false;
function queueAutoSync(){
  if(!cloudConfig?.autoSync)return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer=setTimeout(async()=>{
    if(cloudSyncInFlight){cloudSyncPending=true;return;}
    cloudSyncInFlight=true;
    const snapshot=JSON.stringify(state);
    setSyncStatus("Syncing changes to Google Sheets…");
    try{
      const result=await writeCloudState(JSON.parse(snapshot));
      if(JSON.stringify(state)===snapshot){localStorage.setItem(LOCAL_UPDATED_KEY,result.updatedAt);setSyncStatus("Synced to Google Sheets just now.");}
      else cloudSyncPending=true;
    }catch(error){setSyncStatus(error.message,true);}
    finally{
      cloudSyncInFlight=false;
      if(cloudSyncPending){cloudSyncPending=false;queueAutoSync();}
    }
  },800);
}
async function uploadLocalState(){
  try{
    const config=syncConfigFromForm();
    setSyncStatus("Checking cloud data before upload…");
    const existing=await readCloud("state");
    if(existing.state&&!confirm("Replace the current Google Sheets progress with the data in this browser?"))return;
    setSyncStatus("Uploading your progress…");
    const result=await writeCloudState(JSON.parse(JSON.stringify(state)));
    config.autoSync=true;cloudConfig=config;localStorage.setItem(CLOUD_CONFIG_KEY,JSON.stringify(config));
    localStorage.setItem(LOCAL_UPDATED_KEY,result.updatedAt);
    setSyncStatus("Uploaded and verified. Automatic sync is enabled.");
    toast("Cloud sync is connected.");
  }catch(error){setSyncStatus(error.message,true);}
}
async function downloadCloudState(){
  try{
    const config=syncConfigFromForm();
    setSyncStatus("Loading progress from Google Sheets…");
    const result=await readCloud("state");
    if(!result.state)throw new Error("No saved progress was found in this Google Sheet. Upload this browser's data first.");
    if(!confirm("Replace progress in this browser with the data from Google Sheets?"))return;
    persistDownloadedState(result.state,result.updatedAt);
    config.autoSync=true;cloudConfig=config;localStorage.setItem(CLOUD_CONFIG_KEY,JSON.stringify(config));
    setSyncStatus("Downloaded and verified. Automatic sync is enabled.");
    toast("Cloud progress loaded.");
  }catch(error){setSyncStatus(error.message,true);}
}
async function syncOnStartup(){
  if(!cloudConfig?.autoSync)return;
  cloudSyncInFlight=true;
  setSyncStatus("Checking Google Sheets for newer progress…");
  try{
    const result=await readCloud("state");
    const localUpdated=localStorage.getItem(LOCAL_UPDATED_KEY);
    if(!result.state){
      const written=await writeCloudState(JSON.parse(JSON.stringify(state)));
      localStorage.setItem(LOCAL_UPDATED_KEY,written.updatedAt);
      setSyncStatus("Synced this browser's progress to Google Sheets.");
    }else if(!localUpdated||new Date(result.updatedAt)>new Date(localUpdated)){
      persistDownloadedState(result.state,result.updatedAt);
      setSyncStatus("Loaded the latest progress from Google Sheets.");
    }else if(new Date(localUpdated)>new Date(result.updatedAt)){
      const written=await writeCloudState(JSON.parse(JSON.stringify(state)));
      localStorage.setItem(LOCAL_UPDATED_KEY,written.updatedAt);
      setSyncStatus("Synced this browser's newer progress to Google Sheets.");
    }else setSyncStatus("Your progress is up to date.");
  }catch(error){setSyncStatus(error.message,true);}
  finally{cloudSyncInFlight=false;if(cloudSyncPending){cloudSyncPending=false;queueAutoSync();}}
}
async function saveGmailReminder(){
  if(!cloudConfig?.url)return;
  const enabled=$("emailRemindersEnabled").checked,email=$("reminderEmail").value.trim();
  if(enabled&&!email)throw new Error("Enter the email address that should receive reminders.");
  await postCloud({action:"setReminder",enabled,email,time:$("settingsTime").value||"21:00"});
  const result=await readCloud("reminder");
  if(result.enabled!==enabled||result.email!==email||result.time!==($("settingsTime").value||"21:00"))throw new Error("The Gmail reminder settings could not be verified.");
}
function statusLabel(s){return ({pending:"Pending",in_progress:"In progress",completed:"Completed",missed:"Missed",backlog:"Backlog"})[s]||s;}
function setView(view){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="view-"+view));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $("breadcrumbTitle").textContent=({overview:"Overview",roadmap:"Learning path",project:"LifeOS Builder",settings:"Settings"})[view]||"Overview";
  $("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.goto)));
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
function renderOverview(){
  const completed=state.lessons.filter(l=>l.status==="completed");
  const minutes=completed.reduce((a,l)=>a+(Number(l.minutes)||0),0);
  $("statCompleted").textContent=completed.length;
  $("statHours").textContent=(minutes/60).toFixed(1);
  $("statBacklog").textContent=getBacklog().length;
  const buildProgress=getBuildProgressData();
  const projectPercent=buildProgress.percent;
  const percentLabel=Number.isInteger(projectPercent)?`${projectPercent}%`:`${projectPercent.toFixed(1)}%`;
  $("statBuildProgress").textContent=percentLabel;
  $("statBuildTasks").textContent=`${buildProgress.completedItems} of ${buildProgress.totalItems} linked items done`;
  $("buildProgressPercent").textContent=percentLabel;
  $("buildSummaryDescription").textContent=`${buildProgress.completedItems} of ${buildProgress.totalItems} linked items complete · ${buildProgress.completedSteps} coding steps checked off.`;
  $("buildProgressBar").style.width=projectPercent+"%";
  $("buildTasksDone").textContent=buildProgress.completedItems;
  $("buildTasksInProgress").textContent=buildProgress.completedImplementation;
  $("buildTasksRemaining").textContent=buildProgress.totalItems-buildProgress.completedItems;
  const next=nextLesson();
  const completedToday=completed.some(lesson=>lesson.completedAt===todayISO());
  $("startToday").disabled=!next;
  $("startToday").querySelector("span").textContent=next?(completedToday?"Start next lesson":"Start today's session"):"Learning path complete";
  $("focusTitle").textContent=next?next.title:"All current lessons completed";
  $("focusDescription").textContent=next?next.description:"You have completed the current learning path. Review a lesson or add the next learning stage.";
  $("focusTrack").textContent=next?trackName(next.track):"Career development";
  $("focusDuration").textContent="60 min";
  $("focusStatus").textContent=next?(next.scheduled<todayISO()?"In your backlog":next.scheduled===todayISO()?"Scheduled for today":"Next up"):"Milestone reached";
  $("focusStart").disabled=!next;
  $("focusStart").dataset.lesson=next?.id||"";
  $("focusStart").textContent=completedToday?"Open next lesson":"Open lesson";
  $("focusSkip").disabled=!next;
  const stageHTML=TRACKS.map((t,i)=>{const all=state.lessons.filter(l=>l.track===t.id),done=all.filter(l=>l.status==="completed").length,pct=all.length?Math.round(done/all.length*100):0;return `<div class="stage-row"><div class="stage-number">${String(i+1).padStart(2,"0")}</div><div class="stage-copy"><strong>${t.name}</strong><small>${done} of ${all.length} learning sessions complete</small><div class="stage-progress"><span style="width:${pct}%"></span></div></div><div class="stage-percent">${pct}%</div></div>`}).join("");
  $("stageList").innerHTML=stageHTML;
  const recent=state.activity.slice(0,5);
  $("activityList").innerHTML=recent.length?recent.map(a=>`<div class="activity-item"><span class="activity-dot"></span><div><strong>${escapeHTML(a.title)}</strong><small>${escapeHTML(a.detail)} · ${prettyDate(a.date)}</small></div></div>`).join(""):`<div class="empty-state">Your completed learning sessions will appear here.</div>`;
  renderWeek();
}
function renderWeek(){
  const currentDate=addDays(todayISO(),displayedWeekOffset*7),day=new Date(currentDate+"T12:00:00").getDay(),mondayOffset=(day+6)%7,start=addDays(currentDate,-mondayOffset);
  const days=["M","T","W","T","F","S","S"];let done=0;
  $("weekDays").innerHTML=days.map((label,i)=>{
    const date=addDays(start,i),hasDone=state.lessons.some(lesson=>lesson.status==="completed"&&lesson.completedAt===date),onBreak=isPlannedBreak(date),planned=state.lessons.some(lesson=>lesson.scheduled===date&&lesson.status!=="completed"),isToday=date===todayISO();
    if(hasDone)done++;
    const accessibleDate=new Date(date+"T12:00:00").toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});
    return `<div class="day-cell"><small>${label}</small><div class="day-circle ${hasDone?"done":onBreak?"break":planned?"planned":""} ${isToday?"today":""}" title="${accessibleDate}${onBreak?" · Planned break":""}" aria-label="${accessibleDate}${onBreak?" · Planned break":""}">${onBreak?"B":hasDone?"✓":new Date(date+"T12:00:00").getDate()}</div></div>`;
  }).join("");
  const weekEnd=addDays(start,6);
  $("weekLabel").textContent=`${prettyDate(start)} – ${prettyDate(weekEnd)}`;
  $("weekCount").textContent=`${done} ${done===1?"session":"sessions"}`;
}
function renderSettings(){
  $("pythonTargetDate").value=state.settings.pythonTargetDate||addDays(todayISO(),7);
  const pythonRemaining=state.lessons.filter(lesson=>lesson.track==="python"&&lesson.status!=="completed").length;
  const goalDate=state.settings.pythonTargetDate||addDays(todayISO(),7);
  const daysUntilGoal=Math.round((new Date(goalDate+"T12:00:00")-new Date(todayISO()+"T12:00:00"))/86400000);
  $("pythonGoalSummary").textContent=`Tentative milestone in ${Math.max(0,daysUntilGoal)} days · ${pythonRemaining} Python lessons remain. No daily quota; change this date whenever you need.`;
  document.querySelectorAll("[data-study-day]").forEach(input=>{input.checked=(state.settings.learningDays||DEFAULT_STUDY_DAYS).includes(Number(input.dataset.studyDay));});
  $("schedulePaceStatus").textContent=state.settings.schedulePaceApplied
    ?`Your preferred days are ${state.settings.learningDays.map(day=>["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][day]).join(", ")}.`
    :"Your existing lesson dates are unchanged. Apply your preferred days to schedule unfinished lessons; completed lessons will stay put.";
  const upcoming=state.lessons.filter(lesson=>lesson.status!=="completed").sort((a,b)=>a.scheduled.localeCompare(b.scheduled)||a.order-b.order).slice(0,8);
  $("schedulePreview").innerHTML=upcoming.length?upcoming.map(lesson=>`<div class="table-row"><div><strong>${escapeHTML(lesson.title)}</strong><small>${escapeHTML(trackName(lesson.track))}</small></div><span class="tag">${prettyDate(lesson.scheduled)}</span></div>`).join(""):`<div class="empty-state">All current lessons are complete.</div>`;
  const breaks=state.calendarBreaks.slice().sort((a,b)=>a.start.localeCompare(b.start));
  $("breakList").innerHTML=breaks.length?breaks.map(item=>{
    const duration=Math.round((new Date(item.end+"T12:00:00")-new Date(item.start+"T12:00:00"))/86400000)+1;
    return `<div class="break-item"><span><strong>${prettyDate(item.start)}${item.end===item.start?"":` – ${prettyDate(item.end)}`}</strong><small>${duration} ${duration===1?"day":"days"} · unfinished lessons shifted forward</small></span><button class="mini-button" data-remove-break="${escapeHTML(item.id)}" aria-label="Remove break starting ${prettyDate(item.start)}">Remove</button></div>`;
  }).join(""):`<div class="empty-state">No breaks planned. Add one whenever you need time away from learning.</div>`;
  $("cloudSettingsSummary").textContent=cloudConfig?.url
    ?cloudConfig.autoSync?"Connected on this browser. Saves sync automatically; connect each other browser or device once.":"Google Sheets is connected, but automatic sync is paused on this browser."
    :"Connect to Google Sheets once in each browser or device. The private token is kept in that browser and used automatically for saves.";
}
function renderRoadmap(){
  const q=$("roadmapSearch").value.toLowerCase(),track=$("trackFilter").value,status=$("statusFilter").value;
  const filtered=state.lessons.filter(l=>(track==="all"||l.track===track)&&(!q||(l.title+" "+l.description+" "+trackName(l.track)).toLowerCase().includes(q))&&(status==="all"||(status==="backlog"?l.status!=="completed"&&l.scheduled<todayISO():l.status===status)));
  const groups=TRACKS.map(t=>({track:t,lessons:filtered.filter(l=>l.track===t.id)})).filter(g=>g.lessons.length);
  $("roadmapList").innerHTML=groups.length?groups.map(g=>`<section class="roadmap-group"><div class="roadmap-group-head"><div><strong>${g.track.name}</strong><small class="track-description">${escapeHTML(g.track.desc)}</small></div><small>${g.lessons.filter(l=>l.status==="completed").length}/${g.lessons.length} complete</small></div>${g.lessons.map(l=>`<div class="lesson-row"><div class="lesson-index">${l.order}</div><div class="lesson-copy"><strong>${escapeHTML(l.title)}</strong><small>${prettyDate(l.scheduled)} · ${escapeHTML(l.description)}</small>${l.build?`<span class="lesson-milestone">Build next: ${escapeHTML(l.build)}</span>`:""}</div><div class="lesson-controls"><select class="mini-select" data-status="${l.id}"><option value="pending" ${l.status==="pending"?"selected":""}>Pending</option><option value="in_progress" ${l.status==="in_progress"?"selected":""}>In progress</option><option value="completed" ${l.status==="completed"?"selected":""}>Completed</option><option value="missed" ${l.status==="missed"?"selected":""}>Missed</option></select><button class="mini-button" data-open="${l.id}">Study</button></div></div>`).join("")}</section>`).join(""):`<div class="empty-state">No lessons match these filters.</div>`;
  document.querySelectorAll("[data-status]").forEach(el=>el.addEventListener("change",()=>{
    const lesson=state.lessons.find(item=>item.id===el.dataset.status);
    if(!lesson)return;
    lesson.status=el.value;
    if(lesson.status==="completed"){
      lesson.completedAt=todayISO();
      lesson.minutes=lesson.minutes||60;
      state.activity.unshift({title:lesson.title,detail:"Marked completed",date:todayISO()});
      rescheduleAfterLearningToday();
    }else if(lesson.status==="missed"){
      lesson.scheduled=nextUnoccupiedLearningDate(addDays(todayISO(),1),lesson.id);
      rescheduleBacklog();
    }else{
      rescheduleBacklog();
    }
    save();
  }));
  document.querySelectorAll("[data-open]").forEach(el=>el.addEventListener("click",()=>openLesson(el.dataset.open)));
}
function renderProject(){
  const moduleForTask=module=>({"Finance":"Finance manager","Shopping":"Smart shopping"})[module]||module;
  const linked=state.projectTasks.filter(task=>task.source==="learning").sort((a,b)=>(state.lessons.find(lesson=>lesson.id===a.linkedLessonId)?.order||0)-(state.lessons.find(lesson=>lesson.id===b.linkedLessonId)?.order||0));
  const custom=state.projectTasks.filter(task=>task.source!=="learning");
  $("projectModules").innerHTML=PROJECT_MODULES.map((module,index)=>{
    const tasks=state.projectTasks.filter(task=>moduleForTask(task.module)===module[0]);
    const linkedTasks=tasks.filter(task=>task.source==="learning");
    const customTasks=tasks.filter(task=>task.source!=="learning");
    const steps=linkedTasks.flatMap(task=>task.buildSteps||[]);
    const completeSteps=steps.filter(step=>step.done).length;
    const customDone=customTasks.filter(task=>task.status==="Done").length;
    const total=steps.length+customTasks.length;
    const done=completeSteps+customDone;
    const percent=total?Math.round(done/total*100):0;
    const detail=linkedTasks.length?`${linkedTasks.filter(task=>task.status==="Done").length}/${linkedTasks.length} lessons learned · ${completeSteps}/${steps.length} coding steps done`:`${customDone}/${customTasks.length} tasks done`;
    return `<div class="module-card"><span class="topic-icon">${["₹","◎","◇","✧","☷","▤","▧","⚙"][index]}</span><strong>${escapeHTML(module[0])}</strong><p>${escapeHTML(module[1])}</p><div class="module-progress"><span style="width:${percent}%"></span></div><small class="muted">${detail}</small></div>`;
  }).join("");
  const linkedCards=linked.map(task=>{
    const lesson=state.lessons.find(item=>item.id===task.linkedLessonId);
    if(!lesson)return "";
    const steps=task.buildSteps||[];
    const done=steps.filter(step=>step.done).length;
    const unlocked=task.status==="Done";
    const stepRows=steps.map(step=>`<label class="build-step ${step.done?"complete":""}"><input type="checkbox" data-build-task="${escapeHTML(task.id)}" data-build-step="${escapeHTML(step.id)}" ${step.done?"checked":""} ${unlocked?"":"disabled"}><span>${escapeHTML(step.name)}</span></label>`).join("");
    return `<article class="linked-build-task"><div class="linked-build-heading"><div><div class="eyebrow">${unlocked?"LEARNING COMPLETE · BUILD UNLOCKED":"LEARNING FIRST · BUILD LOCKED"}</div><h3>${escapeHTML(task.name)}</h3><p>${escapeHTML(lesson.build||"Apply this lesson to the LifeOS project.")}</p></div><span class="status-pill ${unlocked?"build-unlocked":"neutral"}">${unlocked?"Learning done":"Lesson pending"}</span></div><div class="linked-build-progress"><span>${done}/${steps.length} coding steps done</span><div class="module-progress"><span style="width:${steps.length?Math.round(done/steps.length*100):0}%"></span></div></div>${!unlocked?`<button class="mini-button build-lesson-button" data-open-build-lesson="${escapeHTML(lesson.id)}">Open lesson to unlock</button>`:""}<div class="build-step-list">${stepRows}</div></article>`;
  }).join("");
  const customRows=custom.map(task=>`<div class="table-row"><div><strong>${escapeHTML(task.name)}</strong><small>${escapeHTML(moduleForTask(task.module))} · Custom task</small></div><div class="row-actions"><select class="mini-select" data-project-status="${escapeHTML(task.id)}"><option ${task.status==="To do"?"selected":""}>To do</option><option ${task.status==="In progress"?"selected":""}>In progress</option><option ${task.status==="Done"?"selected":""}>Done</option></select><button class="mini-button" data-delete-project="${escapeHTML(task.id)}">Delete</button></div></div>`).join("");
  $("projectTaskList").innerHTML=`<div class="linked-build-list">${linkedCards}</div>${customRows?`<div class="custom-project-tasks"><h3>Other project tasks</h3>${customRows}</div>`:""}`;
  document.querySelectorAll("[data-build-task]").forEach(input=>input.addEventListener("change",()=>{
    const task=state.projectTasks.find(item=>item.id===input.dataset.buildTask);
    const step=task?.buildSteps?.find(item=>item.id===input.dataset.buildStep);
    if(!task||task.status!=="Done"||!step){toast("Complete the linked lesson before updating its build steps.");return;}
    step.done=input.checked;save();
    toast(input.checked?"Build step marked done.":"Build step reopened.");
  }));
  document.querySelectorAll("[data-open-build-lesson]").forEach(button=>button.addEventListener("click",()=>openLesson(button.dataset.openBuildLesson)));
  document.querySelectorAll("[data-project-status]").forEach(s=>s.addEventListener("change",()=>{const t=state.projectTasks.find(x=>x.id===s.dataset.projectStatus);if(t)t.status=s.value;save();}));
  document.querySelectorAll("[data-delete-project]").forEach(b=>b.addEventListener("click",()=>{state.projectTasks=state.projectTasks.filter(t=>t.id!==b.dataset.deleteProject);save();}));
}
function renderAll(){renderOverview();renderRoadmap();renderProject();renderSettings();$("reminderTime").value=state.settings.reminderTime||"21:00";$("reminderSummary").textContent=`Daily reminder set for ${state.settings.reminderTime||"21:00"}`;}
let activeLessonId=null;
function openLesson(id){
  const lesson=state.lessons.find(x=>x.id===id);if(!lesson)return;activeLessonId=id;
  $("dialogTitle").textContent=lesson.title;$("dialogDescription").textContent=lesson.description;
  $("dialogChecklist").innerHTML="<ul>"+lesson.checks.map(item=>`<li>${escapeHTML(item)}</li>`).join("")+"</ul>";
  $("dialogResources").innerHTML=(lesson.resources||[]).map(([label,url])=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`).join("")||"<span class=\"muted\">Study links for this stage will be added as you reach it.</span>";
  $("dialogBuildStep").textContent=lesson.build||"Apply this concept to the LifeOS project and record the smallest useful feature.";
  $("dialogBuildAvailability").textContent=lesson.status==="completed"?"Lesson complete — its linked coding steps are now unlocked in LifeOS Builder.":"Complete this lesson to unlock its linked coding steps in LifeOS Builder.";
  $("sessionNote").value=lesson.note||"";$("sessionMinutes").value=lesson.minutes||60;
  $("sessionStatus").value=lesson.status==="missed"?"missed":lesson.status==="completed"?"completed":lesson.status==="in_progress"?"in_progress":"completed";
  $("lessonDialog").showModal();
}
$("focusStart").addEventListener("click",()=>{if($("focusStart").dataset.lesson)openLesson($("focusStart").dataset.lesson);});
$("startToday").addEventListener("click",()=>{const n=nextLesson();if(n)openLesson(n.id);else toast("You have completed the current roadmap.");});
$("focusSkip").addEventListener("click",()=>{const n=nextLesson();if(!n)return;n.scheduled=nextUnoccupiedLearningDate(addDays(todayISO(),1),n.id);rescheduleBacklog();save();toast("Lesson moved to your next available study day.");});
$("saveSession").addEventListener("click",e=>{
  e.preventDefault();
  const lesson=state.lessons.find(item=>item.id===activeLessonId);
  if(!lesson)return;
  const wasCompleted=lesson.status==="completed";
  lesson.note=$("sessionNote").value.trim();
  lesson.minutes=Number($("sessionMinutes").value)||0;
  lesson.status=$("sessionStatus").value;
  if(lesson.status==="completed"){
    lesson.completedAt=todayISO();
    if(!wasCompleted){
      state.activity.unshift({title:lesson.title,detail:`Completed · ${lesson.minutes} minutes`,date:todayISO()});
      rescheduleAfterLearningToday();
    }
  }else if(lesson.status==="missed"){
    lesson.scheduled=nextUnoccupiedLearningDate(addDays(todayISO(),1),lesson.id);
    lesson.minutes=0;
    rescheduleBacklog();
  }else{
    lesson.scheduled=todayISO();
    rescheduleBacklog();
  }
  $("lessonDialog").close();
  save();
  toast("Learning session saved. Your remaining lessons have been updated.");
});
$("dialogMove").addEventListener("click",()=>{const l=state.lessons.find(x=>x.id===activeLessonId);if(!l)return;l.scheduled=nextUnoccupiedLearningDate(addDays(todayISO(),1),l.id);l.status="pending";rescheduleBacklog();$("lessonDialog").close();save();toast("Lesson moved. Your completed work stays untouched.");});
$("projectForm").addEventListener("submit",e=>{e.preventDefault();state.projectTasks.push({id:uid(),name:$("projectTaskName").value.trim(),module:$("projectTaskModule").value,status:$("projectTaskStatus").value});e.target.reset();save();toast("Project task added.");});
function saveReminder(){state.settings.reminderTime=$("reminderTime").value||"21:00";save();toast("Reminder preference saved.");if(state.settings.emailReminders)syncGmailReminderFromDashboard();}
$("saveReminder").addEventListener("click",saveReminder);
function syncGmailReminderFromDashboard(){
  if(!cloudConfig?.url){toast("Connect Google Apps Script in Reminder settings to enable Gmail reminders.");return;}
  $("settingsTime").value=state.settings.reminderTime||"21:00";
  $("reminderEmail").value=state.settings.reminderEmail||"";
  $("emailRemindersEnabled").checked=!!state.settings.emailReminders;
  saveGmailReminder().then(()=>toast("Gmail reminder settings synced.")).catch(error=>toast(error.message));
}
function openCloudSettings(){
  $("settingsTime").value=state.settings.reminderTime||"21:00";
  $("notificationsEnabled").checked=!!state.settings.notifications;
  $("emailRemindersEnabled").checked=!!state.settings.emailReminders;
  $("reminderEmail").value=state.settings.reminderEmail||"";
  $("appsScriptUrl").value=cloudConfig?.url||DEFAULT_APPS_SCRIPT_URL;
  $("syncToken").value=cloudConfig?.token||"";
  $("settingsDialog").showModal();
}
$("reminderButton").addEventListener("click",openCloudSettings);
$("openCloudSettings").addEventListener("click",openCloudSettings);
$("uploadCloud").addEventListener("click",uploadLocalState);
$("downloadCloud").addEventListener("click",downloadCloudState);
$("disableCloudSync").addEventListener("click",()=>{
  if(!cloudConfig)return;
  cloudConfig.autoSync=false;localStorage.setItem(CLOUD_CONFIG_KEY,JSON.stringify(cloudConfig));
  clearTimeout(cloudSyncTimer);cloudSyncPending=false;
  setSyncStatus("Automatic sync is disabled. Your local and cloud data are unchanged.");
});
$("saveSettings").addEventListener("click",async e=>{
  e.preventDefault();
  const emailEnabled=$("emailRemindersEnabled").checked,email=$("reminderEmail").value.trim();
  if(emailEnabled&&!email){toast("Enter the email address that should receive reminders.");return;}
  if(emailEnabled&&!cloudConfig?.url){toast("Connect Google Apps Script before enabling Gmail reminders.");return;}
  state.settings.reminderTime=$("settingsTime").value||"21:00";
  state.settings.notifications=$("notificationsEnabled").checked;
  state.settings.emailReminders=emailEnabled;
  state.settings.reminderEmail=email;
  if(state.settings.notifications&&"Notification"in window){const p=await Notification.requestPermission();if(p!=="granted"){state.settings.notifications=false;toast("Notification permission was not granted.");}}
  save();$("settingsDialog").close();toast("Reminder settings saved.");
  if(cloudConfig?.url)saveGmailReminder().then(()=>toast("Reminder settings saved and Gmail schedule updated.")).catch(error=>{setSyncStatus(error.message,true);toast(error.message);});
});
function checkReminder(){if(!state.settings.notifications||!("Notification"in window)||Notification.permission!=="granted")return;const now=new Date(),[h,m]=(state.settings.reminderTime||"21:00").split(":").map(Number),key=`reminded-${todayISO()}`;if(now.getHours()===h&&now.getMinutes()===m&&!sessionStorage.getItem(key)){new Notification("Time for your LifeOS learning session",{body:"One focused hour today moves your skills forward."});sessionStorage.setItem(key,"1");}}
setInterval(checkReminder,30000);
$("roadmapSearch").addEventListener("input",renderRoadmap);
TRACKS.forEach(t=>{if(!$("trackFilter").querySelector(`option[value="${t.id}"]`)){const o=document.createElement("option");o.value=t.id;o.textContent=t.name;$("trackFilter").appendChild(o);}});
$("trackFilter").addEventListener("change",renderRoadmap);$("statusFilter").addEventListener("change",renderRoadmap);
$("applyStudyDays").addEventListener("click",()=>{
  const days=Array.from(document.querySelectorAll("[data-study-day]:checked")).map(input=>Number(input.dataset.studyDay)).sort((a,b)=>a-b);
  if(!days.length){toast("Choose at least one preferred study day.");return;}
  state.settings.learningDays=days;
  rescheduleAllUnfinished();
  save();toast("Preferred days applied to unfinished lessons. Completed lessons were not changed.");
});
$("extendSchedule").addEventListener("click",()=>{
  const days=Number($("extendDays").value);
  if(!Number.isInteger(days)||days<1||days>90){toast("Choose an extension between 1 and 90 days.");return;}
  extendUnfinishedSchedule(days);
  save();toast(`Unfinished lessons extended by ${days} days.`);
});
$("resetSchedule").addEventListener("click",()=>{rescheduleBacklog();save();toast("Overdue lessons were moved to future preferred study days.");});
$("pythonTargetDate").addEventListener("change",()=>{
  const date=$("pythonTargetDate").value;
  if(!date)return;
  if(date<todayISO()){toast("Choose today or a future date for your tentative target.");$("pythonTargetDate").value=state.settings.pythonTargetDate;return;}
  state.settings.pythonTargetDate=date;save();toast("Tentative Python target updated.");
});
$("breakStartDate").value=todayISO();
$("breakForm").addEventListener("submit",event=>{
  event.preventDefault();
  try{
    const planned=addBreak($("breakStartDate").value,Number($("breakDuration").value));
    save();
    $("breakForm").reset();$("breakStartDate").value=todayISO();$("breakDuration").value="2";
    toast(`Break planned for ${prettyDate(planned.start)}${planned.end===planned.start?"":` through ${prettyDate(planned.end)}`}. Unfinished lessons were shifted.`);
  }catch(error){toast(error.message);}
});
$("breakList").addEventListener("click",event=>{
  const button=event.target.closest("[data-remove-break]");
  if(!button)return;
  state.calendarBreaks=state.calendarBreaks.filter(item=>item.id!==button.dataset.removeBreak);
  save();toast("Break removed from the calendar. Lesson dates remain unchanged.");
});
$("weekPrevious").addEventListener("click",()=>{displayedWeekOffset--;renderWeek();});
$("weekNext").addEventListener("click",()=>{displayedWeekOffset++;renderWeek();});
function exportData(){const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`lifeos-learning-backup-${todayISO()}.json`;a.click();URL.revokeObjectURL(url);toast("Backup exported.");}
$("exportButton").addEventListener("click",exportData);$("exportSide").addEventListener("click",exportData);
$("importFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const parsed=JSON.parse(await f.text());if(!parsed.lessons||!Array.isArray(parsed.lessons))throw new Error("Invalid backup");if(!confirm("Import this backup and replace the progress currently saved in this browser?"))return;state=parsed;normalizeState();save();toast("Backup imported.");}catch(err){toast("Could not import this backup file.");}e.target.value="";});
$("todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"});
renderAll();
if(cloudConfig){$("appsScriptUrl").value=cloudConfig.url||"";$("syncToken").value=cloudConfig.token||"";}
setSyncStatus(cloudConfig?.autoSync?"Automatic cloud sync is enabled.":"Saved in this browser. Connect once for automatic cloud sync.");
syncOnStartup();
