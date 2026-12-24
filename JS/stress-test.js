// The first-visit flow (onboarding.js) decides when to offer the stress check,
// so it no longer pops up on its own over the welcome screen.
  
  function initStressTest() {
    // Check if the user has already taken the test
    const hasCompletedTest = localStorage.getItem('stressTestCompleted');
    
    // If user hasn't completed the test before, show the modal
    if (!hasCompletedTest) {
      createStressTestModal();
      showStressTest();
    }
  }
  
  function createStressTestModal() {
    // Only create the modal if it doesn't exist yet
    if (!document.getElementById('stress-test-modal')) {
      const stressTestHTML = `
        <div id="stress-test-modal" class="stress-test-modal">
          <div class="stress-test-content">
            <div class="stress-test-header">
              <h2>WaveAway Stress Check</h2>
              <p>Take a moment to assess your current stress levels</p>
            </div>
            
            <div class="stress-test-progress">
              <div class="progress-bar">
                <div class="progress-fill"></div>
              </div>
              <div class="question-counter">Question <span id="current-question">1</span> of <span id="total-questions">10</span></div>
            </div>
            
            <div id="stress-test-questions" class="stress-test-questions">
              <!-- Questions will be loaded dynamically -->
            </div>
            
            <div id="stress-test-results" class="stress-test-results">
              <h3>Your Stress Level: <span id="stress-score">0</span></h3>
              <div class="stress-meter">
                <div class="stress-meter-fill"></div>
              </div>
              <div class="stress-category">
                <h4 id="stress-category-title">Minimal Stress</h4>
                <p id="stress-category-description"></p>
              </div>
              <div class="stress-affirmation">
                <p id="affirmation-message"></p>
              </div>
              <div class="recommendations">
                <h4>Recommended WaveAway Features:</h4>
                <ul id="recommended-features"></ul>
              </div>
            </div>
            
            <div class="stress-test-actions">
              <button id="stress-test-prev" class="stress-test-btn secondary" disabled>Previous</button>
              <button id="stress-test-next" class="stress-test-btn primary">Next</button>
              <button id="stress-test-skip" class="stress-test-btn tertiary">Skip Test</button>
              <button id="stress-test-retake" class="stress-test-btn primary hidden">Retake Test</button>
              <button id="stress-test-finish" class="stress-test-btn primary hidden">Continue to WaveAway</button>
            </div>
          </div>
        </div>`;
      
      document.body.insertAdjacentHTML('beforeend', stressTestHTML);
    }
  }
  
  // Show the stress test modal
  function showStressTest() {
    const modal = document.getElementById('stress-test-modal');
    if (modal) {
      modal.classList.add('active');
      setupStressTest();
    } else {
      console.error('Stress test modal not found in the DOM');
    }
  }
  
  // Set up the stress test
  function setupStressTest() {
    const questions = [
      {
        question: "How often have you felt overwhelmed by your responsibilities in the past week?",
        options: [
          { text: "Never", value: 0 },
          { text: "Rarely", value: 1 },
          { text: "Sometimes", value: 2 },
          { text: "Often", value: 3 },
          { text: "Very often", value: 4 }
        ]
      },
      {
        question: "How difficult has it been to relax or unwind at the end of the day?",
        options: [
          { text: "Not difficult at all", value: 0 },
          { text: "Slightly difficult", value: 1 },
          { text: "Moderately difficult", value: 2 },
          { text: "Very difficult", value: 3 },
          { text: "Extremely difficult", value: 4 }
        ]
      },
      {
        question: "How often have you felt irritable or short-tempered recently?",
        options: [
          { text: "Never", value: 0 },
          { text: "Rarely", value: 1 },
          { text: "Sometimes", value: 2 },
          { text: "Often", value: 3 },
          { text: "Very often", value: 4 }
        ]
      },
      {
        question: "How would you rate your quality of sleep in the past week?",
        options: [
          { text: "Excellent", value: 0 },
          { text: "Good", value: 1 },
          { text: "Fair", value: 2 },
          { text: "Poor", value: 3 },
          { text: "Very poor", value: 4 }
        ]
      },
      {
        question: "How often have you had difficulty concentrating on tasks?",
        options: [
          { text: "Never", value: 0 },
          { text: "Rarely", value: 1 },
          { text: "Sometimes", value: 2 },
          { text: "Often", value: 3 },
          { text: "Very often", value: 4 }
        ]
      },
      {
        question: "How frequently have you experienced physical symptoms of stress (headaches, muscle tension, etc.)?",
        options: [
          { text: "Never", value: 0 },
          { text: "Rarely", value: 1 },
          { text: "Sometimes", value: 2 },
          { text: "Often", value: 3 },
          { text: "Very often", value: 4 }
        ]
      },
      {
        question: "How often have you felt unable to cope with all the things you needed to do?",
        options: [
          { text: "Never", value: 0 },
          { text: "Rarely", value: 1 },
          { text: "Sometimes", value: 2 },
          { text: "Often", value: 3 },
          { text: "Very often", value: 4 }
        ]
      },
      {
        question: "How difficult has it been to find time for yourself to relax or do things you enjoy?",
        options: [
          { text: "Not difficult at all", value: 0 },
          { text: "Slightly difficult", value: 1 },
          { text: "Moderately difficult", value: 2 },
          { text: "Very difficult", value: 3 },
          { text: "Extremely difficult", value: 4 }
        ]
      },
      {
        question: "How often have you felt anxious or worried about the future?",
        options: [
          { text: "Never", value: 0 },
          { text: "Rarely", value: 1 },
          { text: "Sometimes", value: 2 },
          { text: "Often", value: 3 },
          { text: "Very often", value: 4 }
        ]
      },
      {
        question: "How would you rate your overall stress level at this moment?",
        options: [
          { text: "Very low", value: 0 },
          { text: "Low", value: 1 },
          { text: "Moderate", value: 2 },
          { text: "High", value: 3 },
          { text: "Very high", value: 4 }
        ]
      }
    ];
    
    // Stress level categories
    const stressCategories = [
      {
        range: [0, 10],
        title: "Minimal Stress",
        description: "You're managing stress well right now. Keep up the good work!",
        affirmation: "I am calm like the gentle waves, peaceful and in control of my thoughts and feelings.",
        recommendations: [
          "Mood Tracker to maintain awareness of your emotional state",
          "Relaxing Audio to enhance your peaceful state",
          "Mini Bubble Game for brief moments of fun",
          "Journaling to reflect on your positive experiences"
        ]
      },
      {
        range: [11, 20],
        title: "Mild Stress",
        description: "You're experiencing some stress but handling it relatively well.",
        affirmation: "I release tension with each breath, like waves washing away footprints on the shore.",
        recommendations: [
          "Breathing Exercises to maintain your calm",
          "Quran Reading/Listening for spiritual comfort",
          "Relaxing Audio to help you unwind",
          "Journaling to express your thoughts"
        ]
      },
      {
        range: [21, 30],
        title: "Moderate Stress",
        description: "Your stress levels are elevated. It's a good time to focus on self-care.",
        affirmation: "I am stronger than the current of stress. Like the ocean, I adapt and find my balance.",
        recommendations: [
          { text: "Breathing Exercises to reduce your stress", highlight: true },
          "Mood Tracker to monitor your emotional patterns",
          "Relaxing Audio to calm your mind",
          "Mini Bubble Game for stress relief",
          "Journaling to process your feelings"
        ]
      },
      {
        range: [31, 40],
        title: "High Stress",
        description: "You're experiencing significant stress. It's important to take active steps to manage it.",
        affirmation: "Even in stormy seas, I can find moments of calm. I have the power to navigate through difficult times.",
        recommendations: [
          { text: "Venting Chatbot to express your feelings", highlight: true },
          { text: "Breathing Exercises for immediate relief", highlight: true },
          "Quran Reading/Listening for spiritual guidance",
          "Relaxing Audio to soothe your mind",
          "Journaling to release your thoughts"
        ]
      }
    ];
    
    // Initialize test variables
    let currentQuestionIndex = 0;
    let answers = Array(questions.length).fill(null);
    
    // DOM elements
    const modal = document.getElementById('stress-test-modal');
    const questionContainer = document.getElementById('stress-test-questions');
    const resultsContainer = document.getElementById('stress-test-results');
    const prevButton = document.getElementById('stress-test-prev');
    const nextButton = document.getElementById('stress-test-next');
    const skipButton = document.getElementById('stress-test-skip');
    const retakeButton = document.getElementById('stress-test-retake');
    const finishButton = document.getElementById('stress-test-finish');
    const progressFill = document.querySelector('.progress-fill');
    const currentQuestionEl = document.getElementById('current-question');
    const totalQuestionsEl = document.getElementById('total-questions');
    
    // Set total questions number
    if (totalQuestionsEl) {
      totalQuestionsEl.textContent = questions.length;
    }
    
    // Load the first question
    loadQuestion(currentQuestionIndex);
    updateProgress();
    
    // Add event listeners
    prevButton.addEventListener('click', goToPreviousQuestion);
    nextButton.addEventListener('click', goToNextQuestion);
    skipButton.addEventListener('click', skipTest);
    retakeButton.addEventListener('click', restartTest);
    finishButton.addEventListener('click', finishTest);
    
    // Load a specific question
    function loadQuestion(index) {
      // Clear previous questions
      questionContainer.innerHTML = '';
      
      // Create question element
      const questionEl = document.createElement('div');
      questionEl.className = 'question-item active';
      
      const questionText = document.createElement('div');
      questionText.className = 'question-text';
      questionText.textContent = questions[index].question;
      
      const answerOptions = document.createElement('div');
      answerOptions.className = 'answer-options';
      
      // Create answer options
      questions[index].options.forEach((option, optionIndex) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'answer-option';
        if (answers[index] === optionIndex) {
          optionEl.classList.add('selected');
        }
        
        const radio = document.createElement('div');
        radio.className = 'answer-option-radio';
        
        const text = document.createElement('div');
        text.className = 'answer-option-text';
        text.textContent = option.text;
        
        optionEl.appendChild(radio);
        optionEl.appendChild(text);
        
        // Add click event
        optionEl.addEventListener('click', () => {
          selectAnswer(index, optionIndex);
        });
        
        answerOptions.appendChild(optionEl);
      });
      
      questionEl.appendChild(questionText);
      questionEl.appendChild(answerOptions);
      questionContainer.appendChild(questionEl);
      
      // Update question counter
      currentQuestionEl.textContent = index + 1;
      
      // Update buttons state
      prevButton.disabled = index === 0;
      
      if (index === questions.length - 1) {
        nextButton.textContent = 'See Results';
      } else {
        nextButton.textContent = 'Next';
      }
      
      // Enable/disable next button based on answer selection
      if (index === questions.length - 1) {
        nextButton.disabled = answers[index] === null;
      } else {
        nextButton.disabled = false;
      }
    }
    
    // Select an answer
    function selectAnswer(questionIndex, optionIndex) {
      answers[questionIndex] = optionIndex;
      
      // Update the UI to show the selected option
      const options = document.querySelectorAll('.answer-option');
      options.forEach((option, index) => {
        if (index === optionIndex) {
          option.classList.add('selected');
        } else {
          option.classList.remove('selected');
        }
      });
      
      // Enable next button if this is the last question
      if (questionIndex === questions.length - 1) {
        nextButton.disabled = false;
      }
    }
    
    // Go to the previous question
    function goToPreviousQuestion() {
      if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
        updateProgress();
      }
    }
    
    // Go to the next question or show results if at the end
    function goToNextQuestion() {
      if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
        updateProgress();
      } else {
        showResults();
      }
    }
    
    // Show test results
    function showResults() {
      // Calculate stress score
      const score = calculateStressScore();
      
      // Find the appropriate category
      const category = getStressCategory(score);
      
      // Update the results UI
      document.getElementById('stress-score').textContent = score + '/' + (questions.length * 4);
      document.getElementById('stress-category-title').textContent = category.title;
      document.getElementById('stress-category-description').textContent = category.description;
      document.getElementById('affirmation-message').textContent = category.affirmation;
      
      // Update the stress meter
      const stressMeterFill = document.querySelector('.stress-meter-fill');
      const percentage = (score / (questions.length * 4)) * 100;
      stressMeterFill.style.width = percentage + '%';
      
      // Populate recommendations
      const recommendationsList = document.getElementById('recommended-features');
      recommendationsList.innerHTML = '';
      
      category.recommendations.forEach(rec => {
        const li = document.createElement('li');
        
        if (typeof rec === 'object' && rec.highlight) {
          li.textContent = rec.text;
          li.classList.add('highlight');
        } else {
          li.textContent = rec;
        }
        
        recommendationsList.appendChild(li);
      });
      
      // Hide questions, show results
      questionContainer.style.display = 'none';
      resultsContainer.style.display = 'block';
      
      // Update buttons
      prevButton.style.display = 'none';
      nextButton.style.display = 'none';
      skipButton.style.display = 'none';
      retakeButton.style.display = 'inline-block';
      finishButton.style.display = 'inline-block';
      
      // Save to localStorage that the test was completed
      localStorage.setItem('stressTestCompleted', 'true');
      localStorage.setItem('stressScore', score);
      localStorage.setItem('stressCategory', category.title);
    }
    
    // Calculate the stress score based on answers
    function calculateStressScore() {
      let score = 0;
      
      answers.forEach((answerIndex, questionIndex) => {
        if (answerIndex !== null) {
          score += questions[questionIndex].options[answerIndex].value;
        }
      });
      
      return score;
    }
    
    // Get the stress category based on score
    function getStressCategory(score) {
      for (const category of stressCategories) {
        if (score >= category.range[0] && score <= category.range[1]) {
          return category;
        }
      }
      return stressCategories[stressCategories.length - 1]; // Default to highest category if not found
    }
    
    // Update the progress bar
    function updateProgress() {
      const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
      if (progressFill) {
        progressFill.style.width = progress + '%';
      }
    }
    
    // Skip the test
    function skipTest() {
      modal.classList.remove('active');
      localStorage.setItem('stressTestCompleted', 'true');
    }
    
    // Restart the test
    function restartTest() {
      currentQuestionIndex = 0;
      answers = Array(questions.length).fill(null);
      
      questionContainer.style.display = 'block';
      resultsContainer.style.display = 'none';
      
      prevButton.style.display = 'inline-block';
      nextButton.style.display = 'inline-block';
      skipButton.style.display = 'inline-block';
      retakeButton.style.display = 'none';
      finishButton.style.display = 'none';
      
      loadQuestion(currentQuestionIndex);
      updateProgress();
    }
    
    // Finish the test and close the modal
    function finishTest() {
      modal.classList.remove('active');
    }
  }
  
  // Add a way to retake the test
  function retakeStressTest() {
    localStorage.removeItem('stressTestCompleted');
    createStressTestModal();
    showStressTest();
  }
  
  // Make the function available globally
  window.showStressTest = showStressTest;
  window.retakeStressTest = retakeStressTest;
  window.maybeShowStressTest = initStressTest; // shows it only if it was never taken or skipped