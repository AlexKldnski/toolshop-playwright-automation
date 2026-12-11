pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    parameters {
        choice(
            name: 'EXECUTION_ENV',
            choices: ['local', 'browserstack'],
            description: 'Select execution environment'
        )
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Verify Environment') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Browsers') {
            when {
                expression {
                    params.EXECUTION_ENV == 'local'
                }
            }
            steps {
                sh 'npx playwright install'
            }
        }

        stage('Run Local Tests') {
            when {
                expression {
                    params.EXECUTION_ENV == 'local'
                }
            }
            steps {
                sh 'npx playwright test tests/login.spec.ts --project=chromium'
            }
        }

        stage('Run BrowserStack Tests') {
            when {
                expression {
                    params.EXECUTION_ENV == 'browserstack'
                }
            }
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'browserstack-credentials',
                        usernameVariable: 'BROWSERSTACK_USERNAME',
                        passwordVariable: 'BROWSERSTACK_ACCESS_KEY'
                    )
                ]) {
                    sh 'npx browserstack-node-sdk playwright test tests/login.spec.ts --workers=1 --retries=0'
                }
            }
        }
    }

    post {
        always {
            junit(
                testResults: 'test-results/results.xml',
                allowEmptyResults: true
            )

            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }
    }
}