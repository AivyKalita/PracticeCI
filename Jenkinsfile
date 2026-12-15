pipeline {
    agent any

    parameters {
        choice(name: 'ENVIRONMENT', choices: ['qa', 'staging'], description: 'Select target environment')
        choice(
            name: 'USER_ROLE',
            choices: ['admin', 'user', 'all'],
            description: 'Select user role to run tests with'
        )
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
                        // Copies the secret file into your workspace as '.env' before running tests
                        bat 'copy /Y "%ENV_FILE%" .env'
                      //  bat 'npx playwright test'
                       bat "set ENV=${params.ENVIRONMENT}&& set USER_ROLE=${params.USER_ROLE}&& npx playwright test"
                    }
                }
            }
        }
    }

    post {
        always {
             bat 'if exist .env del /f /q .env'// // Deletes the temporary .env file from the workspace for security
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
