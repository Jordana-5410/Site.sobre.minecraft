import { useState } from 'react'

interface Question {
  question: string
  options: string[]
  correctAnswer: number
}

const questions: Question[] = [

  {
    question: "Em qual camada do Overworld o jogador encontra a Bedrock?",
    options: [
      "Entre Y=32 e Y=16",
      "Entre Y=0 e Y=-8",
      "Nas camadas mais baixas do mundo",
      "Apenas abaixo de Y=-128"
    ],
    correctAnswer: 2
  },

  {
    question: "Qual minério pode ser encontrado tanto no Overworld quanto no Nether?",
    options: [
      "Carvão",
      "Quartzo do Nether",
      "Ouro",
      "Cobre"
    ],
    correctAnswer: 2
  },

  {
    question: "Qual nome se deve colocar em uma ovelha para que ela fique mudando de cor?",
    options: [
      "jeb_",
      "rainbow",
      "RGB",
      "_jeb"
    ],
    correctAnswer: 0
  },

  {
    question: "Com quantos blocos de altura você morre?",
    options: [
      "13",
      "17",
      "22",
      "23"
    ],
    correctAnswer: 3
  },

  {
    question: "Quanto tempo demora o dia no Minecraft?",
    options: [
      "15 minutos",
      "10 minutos",
      "30 minutos",
      "5 minutos"
    ],
    correctAnswer: 0
  },

  {
    question: "Qual a Creepypasta mais conhecida do Minecraft?",
    options: [
      "Entidade 303",
      "Null",
      "Herobrine",
      "Lick"
    ],
    correctAnswer: 2
  },

  {
    question: "Qual é uma característica especial da Netherite em comparação ao Diamante?",
    options: [
      "Pode ser destruída pela lava",
      "Possui maior durabilidade e não queima na lava quando é um item",
      "É encontrada principalmente no The End",
      "Pode ser obtida diretamente ao minerar minério de Netherite"
    ],
    correctAnswer: 1
  },

  {
    question: "Como matar um rangedor?",
    options: [
      "Bater nele até matá-lo",
      "Colocar fogo nele",
      "Encontrar e destruir o Coração de Rangente",
      "Atirar nele com um arco e flecha"
    ],
    correctAnswer: 2
  },

  {
    question: "Com quantos níveis de XP se precisa para encantar um item no máximo?",
    options: [
      "15",
      "30",
      "28",
      "35"
    ],
    correctAnswer: 1
  },

  {
    question: "Qual item é necessário para criar um Olho do Ender?",
    options: [
      "Pérola do Ender e Pó de Blaze",
      "Pérola do Ender e Quartzo",
      "Cristal do End e Pó de Blaze",
      "Pérola do Ender e Redstone"
    ],
    correctAnswer: 0
  },

  {
    question: "Dá para pegar Ouro com picareta de Ouro?",
    options: [
      "Sim",
      "Talvez",
      "Não",
      "Nunca testei"
    ],
    correctAnswer: 2
  },

  {
    question: "Qual estrutura pode ser encontrada nas ilhas externas do The End?",
    options: [
      "Fortaleza do Nether",
      "Bastião em Ruínas",
      "End City",
      "Stronghold"
    ],
    correctAnswer: 2
  },

  {
    question: "O que acontece se você renomear um vindicator de 'Johnny'?",
    options: [
      "Ele se torna extremamente agressivo e começa a atacar quase todos os mobs",
      "Ele fica totalmente pacífico",
      "Ele troca o machado dele por uma besta",
      "Ele começa a atacar somente os pillagers"
    ],
    correctAnswer: 0
  },

  {
    question: "Qual bloco é utilizado como fonte de energia para ativar um Beacon?",
    options: [
      "Qualquer bloco de pedra",
      "Blocos de minerais",
      "Apenas blocos de diamante",
      "Apenas blocos de obsidiana"
    ],
    correctAnswer: 1
  },

  {
    question: "Com quantos Iron Golens você pode matar o Warden?",
    options: [
      "12",
      "5",
      "30",
      "18"
    ],
    correctAnswer: 0
  },

  {
    question: "Qual é a principal função dos Cristais do End durante a batalha contra o Dragão Ender?",
    options: [
      "Criar novos Endermen",
      "Regenerar a vida do Dragão Ender",
      "Destruir os pilares de obsidiana",
      "Abrir o portal para as End Cities"
    ],
    correctAnswer: 1
  },

  {
    question: "Com quantos hits se mata um Creeper com uma Espada de Netherite? (Sem Críticos)",
    options: [
      "3",
      "4",
      "2",
      "5"
    ],
    correctAnswer: 0
  },

  {
    question: "Em que ano o jogo foi criado?",
    options: [
      "2013",
      "2009",
      "2000",
      "1998"
    ],
    correctAnswer: 1
  },

  {
    question: "O creeper foi um erro, mas ele era para ser o que?",
    options: [
      "Porco",
      "Slime",
      "Zumbi",
      "Vaca"
    ],
    correctAnswer: 0
  },

  {
    question: "O que acontece depois que o Dragão Ender é derrotado pela primeira vez?",
    options: [
      "O The End é destruído",
      "O jogador é levado automaticamente para uma End City",
      "Um portal de saída é ativado e o jogador pode retornar ao Overworld",
      "Todas as ilhas externas desaparecem"
    ],
    correctAnswer: 2
  }

]

function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ]
  }

  return shuffled
}

function Quiz() {
  const [quizQuestions, setQuizQuestions] =
  useState<Question[]>(() => {
    const shuffledQuestions = questions.map(
      (question) => {
        const shuffledOptions = shuffle(
          question.options.map(
            (option, index) => ({
              option,
              isCorrect:
                index === question.correctAnswer,
            })
          )
        )

        return {
          question: question.question,
          options: shuffledOptions.map(
            (item) => item.option
          ),
          correctAnswer:
            shuffledOptions.findIndex(
              (item) => item.isCorrect
            ),
        }
      }
    )

    return shuffle(shuffledQuestions)
  })

  const [currentQuestion, setCurrentQuestion] =
    useState(0)

  const [selectedAnswer, setSelectedAnswer] =
    useState<number | null>(null)

  const [showFeedback, setShowFeedback] =
    useState(false)

  const [score, setScore] = useState(0)

  const [quizCompleted, setQuizCompleted] =
    useState(false)

  const handleAnswerClick = (
    answerIndex: number,
  ) => {
    setSelectedAnswer(answerIndex)
    setShowFeedback(true)

    const isCorrect =
      answerIndex ===
      quizQuestions[currentQuestion].correctAnswer

    if (isCorrect) {
      setScore((previousScore) =>
        previousScore + 1,
      )
    }

    setTimeout(() => {
      if (
        currentQuestion + 1 <
        questions.length
      ) {
        setCurrentQuestion(
          (previousQuestion) =>
            previousQuestion + 1,
        )

        setSelectedAnswer(null)
        setShowFeedback(false)
      } else {
        setQuizCompleted(true)
      }
    }, 1500)
  }

  const restartQuiz = () => {
  const shuffledQuestions = questions.map(
    (question) => {
      const shuffledOptions = shuffle(
        question.options.map(
          (option, index) => ({
            option,
            isCorrect:
              index === question.correctAnswer,
          })
        )
      )

      return {
        question: question.question,
        options: shuffledOptions.map(
          (item) => item.option
        ),
        correctAnswer:
          shuffledOptions.findIndex(
            (item) => item.isCorrect
          ),
      }
    }
  )

  setQuizQuestions(shuffle(shuffledQuestions))

  setCurrentQuestion(0)
  setSelectedAnswer(null)
  setShowFeedback(false)
  setScore(0)
  setQuizCompleted(false)
}

  if (quizCompleted) {
    return (
      <div className="quiz-result">
        <h3>Quiz Concluído!</h3>

        <p className="final-score">
          Sua pontuação:{' '}
          <strong>
            {score}/{questions.length}
          </strong>
        </p>

        <p className="result-message">
          {score === questions.length
            ? 'Perfeito! Você é um verdadeiro especialista em Minecraft!'
            : score >= 14
              ? 'Muito bem! Você conhece bastante o mundo de Minecraft!'
              : score >= 10
                ? 'Nada mal! Continue explorando e aprendendo!'
                : 'Continue explorando o Minecraft e tente novamente!'}
        </p>

        <button
          className="restart-button"
          onClick={restartQuiz}
        >
          Jogar Novamente
        </button>
      </div>
    )
  }

  const current =
    quizQuestions[currentQuestion]

  return (
    <div className="quiz-content">

      <div className="quiz-progress">
        Pergunta {currentQuestion + 1} de{' '}
        {questions.length}
      </div>

      <h3 className="quiz-question">
        {current.question}
      </h3>

      <div className="quiz-options">
        {current.options.map(
          (option, index) => {

            let buttonClass = 'quiz-option'

            if (showFeedback) {

              if (
                index ===
                current.correctAnswer
              ) {
                buttonClass += ' correct'

              } else if (
                index === selectedAnswer
              ) {
                buttonClass += ' incorrect'
              }
            }

            return (
              <button
                key={index}
                className={buttonClass}
                onClick={() =>
                  !showFeedback &&
                  handleAnswerClick(index)
                }
                disabled={showFeedback}
              >
                {option}
              </button>
            )
          },
        )}
      </div>

      <div className="quiz-score">
        Pontuação atual:{' '}
        {score}/{questions.length}
      </div>

    </div>
  )
}

export default Quiz