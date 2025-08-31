import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Play, Pause, Volume2, Star, Clock, AlertTriangle, Bell, Loader2, BarChart3, TrendingUp, Minus, Plus } from 'lucide-react';

// Quiz Components
export const MultipleChoice = ({ 
  question = "Qual a questão a ser respondida?", 
  options = ["Opção 1", "Opção 2", "Opção 3", "Opção 4"] 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <h3 className="text-lg font-semibold mb-4">{question}</h3>
      <RadioGroup className="grid grid-cols-2 gap-4">
        {options.map((option, index) => (
          <div key={index} className="flex items-center space-x-2">
            <RadioGroupItem value={option} id={`option-${index}`} />
            <Label htmlFor={`option-${index}`}>{option}</Label>
          </div>
        ))}
      </RadioGroup>
    </CardContent>
  </Card>
);

export const SingleChoice = ({ 
  question = "Escolha uma opção:", 
  options = ["Sim", "Não"] 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <h3 className="text-lg font-semibold mb-4">{question}</h3>
      <div className="flex flex-col gap-3">
        {options.map((option, index) => (
          <Button key={index} variant="outline" className="justify-start">
            {option}
          </Button>
        ))}
      </div>
    </CardContent>
  </Card>
);

export const YesNo = ({ question = "Pergunta sim/não?" }) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <h3 className="text-lg font-semibold mb-4">{question}</h3>
      <div className="flex gap-4">
        <Button className="flex-1 bg-green-500 hover:bg-green-600">Sim</Button>
        <Button variant="outline" className="flex-1">Não</Button>
      </div>
    </CardContent>
  </Card>
);

// Media Components
export const VideoResponse = ({ placeholder = "Grave sua resposta em vídeo" }) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <Play className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600">{placeholder}</p>
        <Button className="mt-4">
          <Play className="w-4 h-4 mr-2" />
          Gravar Vídeo
        </Button>
      </div>
    </CardContent>
  </Card>
);

export const Audio = ({ src = "", title = "Áudio" }) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="flex items-center gap-4">
        <Button size="sm" variant="outline">
          <Play className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <div className="h-2 bg-gray-200 rounded-full">
            <div className="h-2 bg-blue-500 rounded-full w-1/3"></div>
          </div>
        </div>
        <Volume2 className="w-4 h-4 text-gray-500" />
      </div>
      <p className="text-sm text-gray-600 mt-2">{title}</p>
    </CardContent>
  </Card>
);

// Alert Components
export const Alert = ({ 
  title = "Alerta", 
  message = "Esta é uma mensagem de alerta importante!", 
  type = "warning" 
}) => (
  <Card className={`w-full border-l-4 ${
    type === 'warning' ? 'border-l-yellow-500' : 
    type === 'error' ? 'border-l-red-500' : 
    'border-l-blue-500'
  }`}>
    <CardContent className="p-4">
      <div className="flex items-center gap-3">
        <AlertTriangle className={`w-5 h-5 ${
          type === 'warning' ? 'text-yellow-500' : 
          type === 'error' ? 'text-red-500' : 
          'text-blue-500'
        }`} />
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-sm text-gray-600">{message}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

export const Notification = ({ 
  title = "Notificação", 
  message = "Você tem uma nova notificação", 
  time = "Agora" 
}) => (
  <Card className="w-full">
    <CardContent className="p-4">
      <div className="flex items-start gap-3">
        <Bell className="w-5 h-5 text-blue-500 mt-0.5" />
        <div className="flex-1">
          <h4 className="font-semibold text-sm">{title}</h4>
          <p className="text-xs text-gray-600">{message}</p>
          <span className="text-xs text-gray-400">{time}</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

// Utility Components
export const Timer = ({ time = 300, label = "Tempo restante" }) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  
  return (
    <Card className="w-full">
      <CardContent className="p-6 text-center">
        <Clock className="w-8 h-8 mx-auto mb-3 text-blue-500" />
        <p className="text-sm text-gray-600 mb-2">{label}</p>
        <div className="text-3xl font-bold text-blue-600">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </CardContent>
    </Card>
  );
};

export const Loading = ({ message = "Carregando..." }) => (
  <Card className="w-full">
    <CardContent className="p-8 text-center">
      <Loader2 className="w-8 h-8 mx-auto mb-4 animate-spin text-blue-500" />
      <p className="text-gray-600">{message}</p>
    </CardContent>
  </Card>
);

export const Level = ({ 
  currentLevel = 1, 
  maxLevel = 10, 
  experience = 75, 
  title = "Nível Atual" 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="text-3xl font-bold text-blue-600">
          {currentLevel} / {maxLevel}
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="bg-blue-500 h-3 rounded-full transition-all duration-300"
          style={{ width: `${experience}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-600 text-center mt-2">{experience}% para o próximo nível</p>
    </CardContent>
  </Card>
);

// Content Components
export const Testimonial = ({ 
  name = "Rafael Nascimento", 
  role = "@rafael.nascimento", 
  content = "A experiência foi excelente do início ao fim. Atendimento rápido, equipe super atenciosa e resultados acima do esperado. Com certeza recomendaria!",
  rating = 5,
  avatar = ""
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-lg font-semibold">{name.charAt(0)}</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold">{name}</h4>
            <span className="text-sm text-gray-500">{role}</span>
          </div>
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          <p className="text-gray-700 text-sm">{content}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

export const FAQ = ({ 
  question = "Qual a primeira dúvida a ser resolvida?", 
  answer = "Este é apenas um texto de exemplo utilizado para ilustrar como a resposta de uma dúvida frequente será exibida nesta seção."
}) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <Card className="w-full">
      <CardContent className="p-0">
        <Button
          variant="ghost"
          className="w-full p-4 text-left justify-between h-auto"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="font-medium">{question}</span>
          <span className="text-xl">{isOpen ? '−' : '+'}</span>
        </Button>
        {isOpen && (
          <div className="px-4 pb-4">
            <p className="text-gray-600 text-sm">{answer}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export const PriceCard = ({ 
  title = "Plano PRO", 
  price = "89,90", 
  currency = "R$", 
  period = "à vista",
  discount = "10% off" 
}) => (
  <Card className="w-full">
    <CardContent className="p-6 text-center">
      {discount && (
        <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full inline-block mb-3">
          {discount}
        </div>
      )}
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <div className="text-3xl font-bold text-blue-600 mb-1">
        {currency} {price}
      </div>
      <p className="text-gray-600 text-sm">{period}</p>
    </CardContent>
  </Card>
);

export const BeforeAfter = ({ 
  beforeText = "Antes", 
  afterText = "Depois", 
  beforeImage = "", 
  afterImage = "" 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="w-full h-32 bg-gray-200 rounded mb-2 flex items-center justify-center">
            {beforeImage ? (
              <img src={beforeImage} alt="Antes" className="w-full h-full object-cover rounded" />
            ) : (
              <span className="text-gray-500">Antes</span>
            )}
          </div>
          <p className="font-medium">{beforeText}</p>
        </div>
        <div className="text-center">
          <div className="w-full h-32 bg-gray-200 rounded mb-2 flex items-center justify-center">
            {afterImage ? (
              <img src={afterImage} alt="Depois" className="w-full h-full object-cover rounded" />
            ) : (
              <span className="text-gray-500">Depois</span>
            )}
          </div>
          <p className="font-medium">{afterText}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

export const Metrics = ({ 
  title = "Métricas", 
  value = "1,234", 
  label = "Total de Visualizações", 
  change = "+12%" 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <div className="text-3xl font-bold text-blue-600">{value}</div>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">{change}</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

export const Chart = ({ 
  title = "Gráfico", 
  type = "bar", 
  data = [30, 45, 60, 75] 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="h-32 flex items-end justify-between gap-2">
        {data.map((value, index) => (
          <div key={index} className="flex-1 bg-blue-500 rounded-t" style={{ height: `${value}%` }}></div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export const Carousel = ({ items = ["Item 1", "Item 2", "Item 3"] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="relative">
          <div className="overflow-hidden rounded-lg">
            <div className="flex transition-transform duration-300" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {items.map((item, index) => (
                <div key={index} className="w-full flex-shrink-0 bg-gray-100 h-32 flex items-center justify-center">
                  <span className="text-gray-600">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {items.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full ${index === currentIndex ? 'bg-blue-500' : 'bg-gray-300'}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const Spacer = ({ height = 40 }) => (
  <div style={{ height: `${height}px` }} className="w-full"></div>
);

export const ScriptEmbed = ({ code = "// Seu código JavaScript aqui" }) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <div className="bg-gray-100 rounded p-4 font-mono text-sm">
        <pre className="text-gray-700">{code}</pre>
      </div>
    </CardContent>
  </Card>
);

export const Arguments = ({ 
  title = "Argumentos", 
  points = ["Ponto 1", "Ponto 2", "Ponto 3"] 
}) => (
  <Card className="w-full">
    <CardContent className="p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <ul className="space-y-2">
        {points.map((point, index) => (
          <li key={index} className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);