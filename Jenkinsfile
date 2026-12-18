pipeline {
    agent any

    parameters {
        choice(name: 'ENVIRONMENT', choices: ['qa', 'staging'], description: 'Select target environment')
    }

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
                withCredentials([file(credentialsId: 'ENV_FILE', variable: 'ENV_FILE')]) {
                    catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                        // Deletes old Allure results so previous failed runs don't merge into the report
                        bat 'if exist allure-results rmdir /s /q allure-results'
                        // Copies the secret file into your workspace as '.env' before running tests
                        bat 'copy /Y "%ENV_FILE%" .env'
                        bat "set ENV=${params.ENVIRONMENT}&& npx playwright test"
                    }
                }
            }
        }
    }

    post {
        always {
            bat 'if exist .env del /f /q .env' // Deletes the temporary .env file from the workspace for security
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
