pipeline {
    agent any

    tools {
        // Must match the exact names you gave in Step 2
        nodejs 'NodeJS'
    }

    stages {
        stage('Checkout Code') {
            steps {
                // Pulls your code from GitHub
                git branch: 'main', url: 'https://github.com/AivyKalita/PracticeCI.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                // Use 'bat' for Windows. (If you ever switch to Mac/Linux, change 'bat' to 'sh')
                bat 'npm ci'
                bat 'npx playwright install --with-deps'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                // Runs your tests. 'catchError' ensures Jenkins still generates the report even if a test fails!
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat 'npx playwright test'
                }
            }
        }
    }

    post {
        always {
            // Generates and attaches the Allure report to the Jenkins build
            allure([
                includeProperties: false,
                jdk: '',
                properties: [],
                reportBuildPolicy: 'ALWAYS',
                results: [[path: 'allure-results']]
            ])
        }
    }
}
