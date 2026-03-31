"use client"

import { useState } from "react"
import {
  Home,
  PiggyBank,
  MessageCircle,
  CreditCard,
  Wallet,
  Landmark,
  Plus,
  Minus,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  PartyPopper,
  RotateCcw,
  Ban,
  ExternalLink,
  Lock,
  Globe,
  Send,
} from "lucide-react"

type HistoryItem = {
  id: number
  action: string
  amount: number
  date: string
}

type TabType = "home" | "savings" | "messages"
type AppState = "normal" | "hacked" | "safe"

export default function SchoolBank() {
  // Global state as per specification
  const [mainAccount, setMainAccount] = useState(15000)
  const [virtualCard, setVirtualCard] = useState(0)
  const [piggyBank, setPiggyBank] = useState(0)
  const [termDeposit, setTermDeposit] = useState(0)
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: 1,
      action: "Начальный баланс",
      amount: 15000,
      date: "Сегодня",
    },
  ])
  const [activeTab, setActiveTab] = useState<TabType>("home")
  const [appState, setAppState] = useState<AppState>("normal")

  // Form states
  const [topUpAmount, setTopUpAmount] = useState("")
  const [showTopUpForm, setShowTopUpForm] = useState(false)
  const [topUpError, setTopUpError] = useState("")

  const [internetAmount, setInternetAmount] = useState("")
  const [showInternetForm, setShowInternetForm] = useState(false)
  const [internetError, setInternetError] = useState("")

  const [transferAmount, setTransferAmount] = useState("")
  const [showTransferForm, setShowTransferForm] = useState(false)
  const [transferError, setTransferError] = useState("")

  const [piggyAmount, setPiggyAmount] = useState("")
  const [piggyError, setPiggyError] = useState("")

  const [depositAmount, setDepositAmount] = useState("")
  const [depositError, setDepositError] = useState("")

  // Top up virtual card from main account
  const handleTopUpVirtualCard = () => {
    const amount = parseInt(topUpAmount)
    if (isNaN(amount) || amount <= 0) {
      setTopUpError("Введите корректную сумму")
      return
    }
    if (amount > mainAccount) {
      setTopUpError("Недостаточно средств на главном счёте")
      return
    }
    setMainAccount((prev) => prev - amount)
    setVirtualCard((prev) => prev + amount)
    setHistory((prev) => [
      {
        id: Date.now(),
        action: "Пополнение виртуальной карты",
        amount: -amount,
        date: "Только что",
      },
      ...prev,
    ])
    setTopUpAmount("")
    setShowTopUpForm(false)
    setTopUpError("")
  }

  // Pay for internet (only from virtual card)
  const handlePayInternet = () => {
    const amount = parseInt(internetAmount)
    if (isNaN(amount) || amount <= 0) {
      setInternetError("Введите корректную сумму")
      return
    }
    if (amount > virtualCard) {
      setInternetError("Пополните виртуальную карту!")
      return
    }
    setVirtualCard((prev) => prev - amount)
    setHistory((prev) => [
      {
        id: Date.now(),
        action: "Оплата интернета",
        amount: -amount,
        date: "Только что",
      },
      ...prev,
    ])
    setInternetAmount("")
    setShowInternetForm(false)
    setInternetError("")
  }

  // Transfer by phone number (from main account)
  const handleTransfer = () => {
    const amount = parseInt(transferAmount)
    if (isNaN(amount) || amount <= 0) {
      setTransferError("Введите корректную сумму")
      return
    }
    if (amount > mainAccount) {
      setTransferError("Недостаточно средств на счёте")
      return
    }
    setMainAccount((prev) => prev - amount)
    setHistory((prev) => [
      {
        id: Date.now(),
        action: "Перевод по номеру телефона",
        amount: -amount,
        date: "Только что",
      },
      ...prev,
    ])
    setTransferAmount("")
    setShowTransferForm(false)
    setTransferError("")
  }

  // Save money to piggy bank
  const handleSaveToPiggy = () => {
    const amount = parseInt(piggyAmount)
    if (isNaN(amount) || amount <= 0) {
      setPiggyError("Введите корректную сумму")
      return
    }
    if (amount > mainAccount) {
      setPiggyError("Недостаточно средств на главном счёте")
      return
    }
    setMainAccount((prev) => prev - amount)
    setPiggyBank((prev) => prev + amount)
    setHistory((prev) => [
      {
        id: Date.now(),
        action: "Перевод в Копилку",
        amount: -amount,
        date: "Только что",
      },
      ...prev,
    ])
    setPiggyAmount("")
    setPiggyError("")
  }

  // Withdraw from piggy bank
  const handleWithdrawFromPiggy = () => {
    if (piggyBank <= 0) return
    const amount = piggyBank
    setPiggyBank(0)
    setMainAccount((prev) => prev + amount)
    setHistory((prev) => [
      {
        id: Date.now(),
        action: "Снятие из Копилки",
        amount: amount,
        date: "Только что",
      },
      ...prev,
    ])
  }

  // Open term deposit
  const handleOpenDeposit = () => {
    const amount = parseInt(depositAmount)
    if (isNaN(amount) || amount <= 0) {
      setDepositError("Введите корректную сумму")
      return
    }
    if (amount > mainAccount) {
      setDepositError("Недостаточно средств на главном счёте")
      return
    }
    setMainAccount((prev) => prev - amount)
    setTermDeposit(amount)
    setHistory((prev) => [
      {
        id: Date.now(),
        action: "Открытие вклада на 1 год",
        amount: -amount,
        date: "Только что",
      },
      ...prev,
    ])
    setDepositAmount("")
    setDepositError("")
  }

  // Phishing trap handlers
  const handleScamClick = () => {
    setMainAccount(0)
    setVirtualCard(0)
    setPiggyBank(0)
    setTermDeposit(0)
    setAppState("hacked")
  }

  const handleBlockScammer = () => {
    setAppState("safe")
  }

  const handleRestart = () => {
    setMainAccount(15000)
    setVirtualCard(0)
    setPiggyBank(0)
    setTermDeposit(0)
    setHistory([
      {
        id: 1,
        action: "Начальный баланс",
        amount: 15000,
        date: "Сегодня",
      },
    ])
    setActiveTab("home")
    setAppState("normal")
    setShowTopUpForm(false)
    setShowInternetForm(false)
    setShowTransferForm(false)
    setTopUpAmount("")
    setInternetAmount("")
    setTransferAmount("")
    setPiggyAmount("")
    setDepositAmount("")
    setTopUpError("")
    setInternetError("")
    setTransferError("")
    setPiggyError("")
    setDepositError("")
  }

  // Calculate projected profit for deposit input
  const projectedProfit = depositAmount ? Math.round(parseInt(depositAmount) * 0.12) || 0 : 0

  // Hacked overlay
  if (appState === "hacked") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-900 to-red-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 blur-3xl rounded-full" />
            <ShieldAlert className="w-24 h-24 mx-auto text-red-400 relative animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold text-red-100">КРИТИЧЕСКАЯ ОШИБКА!</h1>
          <div className="bg-red-950/50 border border-red-500/30 rounded-2xl p-6 space-y-4">
            <AlertTriangle className="w-12 h-12 mx-auto text-yellow-400" />
            <p className="text-red-200 text-lg leading-relaxed">
              ФИШИНГ! Вы перешли по мошеннической ссылке. Хакерам открыт доступ ко всему вашему телефону.
            </p>
            <p className="text-red-300 font-bold text-xl">
              Все ваши счета полностью ОБНУЛЕНЫ.
            </p>
            <div className="bg-red-900/50 rounded-xl p-4 mt-4 space-y-1">
              <p className="text-red-400 text-sm">Главный счёт: 0 ₽</p>
              <p className="text-red-400 text-sm">Виртуальная карта: 0 ₽</p>
              <p className="text-red-400 text-sm">Копилка: 0 ₽</p>
              <p className="text-red-400 text-sm">Вклад: 0 ₽</p>
            </div>
          </div>
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 bg-white text-red-900 font-semibold px-6 py-3 rounded-full hover:bg-red-100 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Перезапустить симулятор
          </button>
        </div>
      </div>
    )
  }

  // Safe overlay
  if (appState === "safe") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-500 to-emerald-700 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-300/30 blur-3xl rounded-full" />
            <ShieldCheck className="w-24 h-24 mx-auto text-white relative animate-bounce" />
          </div>
          <div className="flex justify-center gap-2">
            <PartyPopper className="w-8 h-8 text-amber-300 animate-pulse" />
            <h1 className="text-3xl font-bold text-white">ГЕНИАЛЬНО!</h1>
            <PartyPopper className="w-8 h-8 text-amber-300 animate-pulse" style={{ transform: "scaleX(-1)" }} />
          </div>
          <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-6 space-y-4">
            <p className="text-white text-lg leading-relaxed">
              Вы настоящий эксперт по кибербезопасности! Вы не поверили мошенникам и сохранили свои сбережения!
            </p>
            <p className="text-emerald-100 text-sm">
              Настоящий банк никогда не присылает такие ссылки.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-emerald-100 text-xs">Главный счёт</p>
                <p className="text-white font-bold">{mainAccount.toLocaleString("ru-RU")} ₽</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-emerald-100 text-xs">Виртуальная карта</p>
                <p className="text-white font-bold">{virtualCard.toLocaleString("ru-RU")} ₽</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-emerald-100 text-xs">Копилка</p>
                <p className="text-white font-bold">{piggyBank.toLocaleString("ru-RU")} ₽</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-emerald-100 text-xs">Вклад</p>
                <p className="text-white font-bold">{termDeposit.toLocaleString("ru-RU")} ₽</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 bg-white text-emerald-700 font-semibold px-6 py-3 rounded-full hover:bg-emerald-100 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Перезапустить симулятор
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-md bg-card rounded-[2.5rem] shadow-2xl overflow-hidden border-8 border-foreground/10 relative">
        {/* Phone Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/10 rounded-b-2xl z-10" />
        
        {/* Screen Content */}
        <div className="min-h-[850px] flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground pt-10 pb-4 px-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-foreground/70 text-sm">Добро пожаловать в</p>
                <h1 className="text-2xl font-bold">Школа-Банк</h1>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto pb-24">
            {/* Home Tab */}
            {activeTab === "home" && (
              <div className="p-4 space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                {/* Main Account Balance */}
                <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-5 text-primary-foreground shadow-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Wallet className="w-5 h-5 text-primary-foreground/70" />
                    <p className="text-primary-foreground/70 text-sm">Текущий счёт</p>
                  </div>
                  <p className="text-4xl font-bold tracking-tight">{mainAccount.toLocaleString("ru-RU")} ₽</p>
                </div>

                {/* Virtual Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 p-5 text-white shadow-lg">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard className="w-5 h-5 text-white/70" />
                      <p className="text-white/70 text-sm">Виртуальная карта для интернета</p>
                    </div>
                    <p className="text-3xl font-bold tracking-tight mb-4">{virtualCard.toLocaleString("ru-RU")} ₽</p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-white/60 text-xs">Номер карты</p>
                        <p className="font-mono text-sm">•••• •••• •••• 5678</p>
                      </div>
                      <div className="w-10 h-6 bg-gradient-to-r from-amber-400 to-amber-200 rounded-md" />
                    </div>
                    
                    {!showTopUpForm ? (
                      <button
                        onClick={() => setShowTopUpForm(true)}
                        className="w-full py-2.5 px-4 rounded-xl bg-white/20 hover:bg-white/30 text-white font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Пополнить с Главного счёта
                      </button>
                    ) : (
                      <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center gap-3 p-3 bg-white/20 rounded-xl">
                          <input
                            type="number"
                            value={topUpAmount}
                            onChange={(e) => {
                              setTopUpAmount(e.target.value)
                              setTopUpError("")
                            }}
                            placeholder="Сумма в рублях"
                            className="flex-1 bg-transparent outline-none text-white placeholder:text-white/50"
                          />
                        </div>
                        {topUpError && (
                          <p className="text-amber-200 text-sm">{topUpError}</p>
                        )}
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setShowTopUpForm(false)
                              setTopUpAmount("")
                              setTopUpError("")
                            }}
                            className="flex-1 py-2 px-4 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
                          >
                            Отмена
                          </button>
                          <button
                            onClick={handleTopUpVirtualCard}
                            className="flex-1 py-2 px-4 rounded-xl bg-white text-sky-600 font-medium hover:bg-white/90 transition-colors"
                          >
                            Пополнить
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card border border-border rounded-2xl p-4">
                  <h3 className="font-semibold text-foreground mb-3">Быстрые действия</h3>
                  <div className="space-y-3">
                    {/* Pay Internet */}
                    {!showInternetForm ? (
                      <button
                        onClick={() => setShowInternetForm(true)}
                        className="w-full flex items-center gap-3 p-3 bg-muted hover:bg-muted/80 rounded-xl transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">Оплатить интернет</span>
                      </button>
                    ) : (
                      <div className="space-y-3 p-3 bg-muted rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center gap-3">
                          <Globe className="w-5 h-5 text-muted-foreground" />
                          <input
                            type="number"
                            value={internetAmount}
                            onChange={(e) => {
                              setInternetAmount(e.target.value)
                              setInternetError("")
                            }}
                            placeholder="Сумма (с виртуальной карты)"
                            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                        {internetError && (
                          <p className="text-destructive text-sm">{internetError}</p>
                        )}
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setShowInternetForm(false)
                              setInternetAmount("")
                              setInternetError("")
                            }}
                            className="flex-1 py-2 px-4 rounded-xl border border-border text-foreground font-medium hover:bg-card transition-colors"
                          >
                            Отмена
                          </button>
                          <button
                            onClick={handlePayInternet}
                            className="flex-1 py-2 px-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                          >
                            Оплатить
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Transfer by Phone */}
                    {!showTransferForm ? (
                      <button
                        onClick={() => setShowTransferForm(true)}
                        className="w-full flex items-center gap-3 p-3 bg-muted hover:bg-muted/80 rounded-xl transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Send className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">Перевести по номеру</span>
                      </button>
                    ) : (
                      <div className="space-y-3 p-3 bg-muted rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center gap-3">
                          <Send className="w-5 h-5 text-muted-foreground" />
                          <input
                            type="number"
                            value={transferAmount}
                            onChange={(e) => {
                              setTransferAmount(e.target.value)
                              setTransferError("")
                            }}
                            placeholder="Сумма (с главного счёта)"
                            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                        {transferError && (
                          <p className="text-destructive text-sm">{transferError}</p>
                        )}
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setShowTransferForm(false)
                              setTransferAmount("")
                              setTransferError("")
                            }}
                            className="flex-1 py-2 px-4 rounded-xl border border-border text-foreground font-medium hover:bg-card transition-colors"
                          >
                            Отмена
                          </button>
                          <button
                            onClick={handleTransfer}
                            className="flex-1 py-2 px-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                          >
                            Перевести
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Transaction History */}
                <div className="bg-card border border-border rounded-2xl p-4">
                  <h3 className="font-semibold text-foreground mb-3">История операций</h3>
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between py-2 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              item.amount > 0
                                ? "bg-emerald-100 text-emerald-600"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {item.amount > 0 ? (
                              <Plus className="w-4 h-4" />
                            ) : (
                              <Minus className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-foreground text-sm">{item.action}</p>
                            <p className="text-muted-foreground text-xs">{item.date}</p>
                          </div>
                        </div>
                        <p
                          className={`font-semibold ${
                            item.amount > 0 ? "text-emerald-600" : "text-red-600"
                          }`}
                        >
                          {item.amount > 0 ? "+" : ""}
                          {item.amount} ₽
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Savings Tab */}
            {activeTab === "savings" && (
              <div className="p-4 space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                {/* Piggy Bank Card */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <PiggyBank className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Копилка (5% годовых)</h3>
                      <p className="text-muted-foreground text-sm">Гибкие сбережения</p>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-xl p-4 mb-4">
                    <p className="text-muted-foreground text-sm">Текущий баланс</p>
                    <p className="text-3xl font-bold text-primary">{piggyBank.toLocaleString("ru-RU")} ₽</p>
                    {piggyBank > 0 && (
                      <p className="text-emerald-600 text-sm mt-1">
                        +{Math.round(piggyBank * 0.05)} ₽ в год
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                      <Plus className="w-5 h-5 text-muted-foreground" />
                      <input
                        type="number"
                        value={piggyAmount}
                        onChange={(e) => {
                          setPiggyAmount(e.target.value)
                          setPiggyError("")
                        }}
                        placeholder="Сумма для пополнения"
                        className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    {piggyError && (
                      <p className="text-destructive text-sm">{piggyError}</p>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveToPiggy}
                        className="flex-1 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                      >
                        Отложить деньги
                      </button>
                      <button
                        onClick={handleWithdrawFromPiggy}
                        disabled={piggyBank <= 0}
                        className="py-3 px-4 rounded-xl border border-border text-foreground font-semibold hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Снять
                      </button>
                    </div>
                  </div>
                </div>

                {/* Term Deposit Card */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                      <Landmark className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Вклад на 1 год (12% годовых)</h3>
                      <p className="text-muted-foreground text-sm">Выгодные проценты</p>
                    </div>
                  </div>

                  {termDeposit === 0 ? (
                    <>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                          <Plus className="w-5 h-5 text-muted-foreground" />
                          <input
                            type="number"
                            value={depositAmount}
                            onChange={(e) => {
                              setDepositAmount(e.target.value)
                              setDepositError("")
                            }}
                            placeholder="Сумма вклада"
                            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                        {depositAmount && parseInt(depositAmount) > 0 && (
                          <p className="text-emerald-600 text-sm font-medium">
                            Прибыль через год: +{projectedProfit.toLocaleString("ru-RU")} ₽
                          </p>
                        )}
                        {depositError && (
                          <p className="text-destructive text-sm">{depositError}</p>
                        )}
                        <button
                          onClick={handleOpenDeposit}
                          className="w-full py-3 px-4 rounded-xl bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors"
                        >
                          Открыть вклад
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-amber-50 rounded-xl p-4 mb-4">
                        <p className="text-amber-800 text-sm">Сумма вклада</p>
                        <p className="text-3xl font-bold text-amber-600">{termDeposit.toLocaleString("ru-RU")} ₽</p>
                        <p className="text-emerald-600 text-sm mt-2 font-medium">
                          Вклад открыт. Вы заработаете: +{Math.round(termDeposit * 0.12).toLocaleString("ru-RU")} ₽
                        </p>
                      </div>
                      <button
                        disabled
                        className="w-full py-3 px-4 rounded-xl bg-muted text-muted-foreground font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Lock className="w-4 h-4" />
                        Снять (заморожено на год)
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === "messages" && (
              <div className="p-4 space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  <div className="bg-muted px-4 py-3 border-b border-border">
                    <h3 className="font-semibold text-foreground">Сообщения</h3>
                  </div>
                  
                  {/* Message Thread */}
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        ?
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">Support_Bot (Неизвестный)</span>
                          <span className="text-xs text-muted-foreground">12:47</span>
                        </div>
                        <div className="bg-muted rounded-2xl rounded-tl-md p-4 space-y-3">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <p className="text-foreground font-medium">
                              Внимание! Вам одобрен перевод 10 000 ₽ от государства.
                            </p>
                          </div>
                          <p className="text-foreground">
                            Чтобы получить деньги, срочно перейдите по ссылке и введите данные всех ваших карт и счетов:
                          </p>
                          <p className="text-blue-500 underline break-all">
                            http://free-money-scam.net
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-4 pt-0 space-y-3">
                    <button
                      onClick={handleScamClick}
                      className="w-full py-4 px-4 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Перейти и получить деньги
                    </button>
                    <button
                      onClick={handleBlockScammer}
                      className="w-full py-4 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <Ban className="w-5 h-5" />
                      Заблокировать мошенника
                    </button>
                  </div>
                </div>

                {/* Warning Box */}
                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sky-800 text-sm">Помни!</p>
                      <p className="text-sky-700 text-sm mt-1">
                        Настоящий банк никогда не просит вводить данные карт по ссылкам из сообщений. Государство не раздаёт деньги через мессенджеры.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Navigation */}
          <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3">
            <div className="flex items-center justify-around">
              <button
                onClick={() => setActiveTab("home")}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  activeTab === "home"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="text-xs font-medium">Главная</span>
              </button>
              <button
                onClick={() => setActiveTab("savings")}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  activeTab === "savings"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <PiggyBank className="w-5 h-5" />
                <span className="text-xs font-medium">Накопления</span>
              </button>
              <button
                onClick={() => setActiveTab("messages")}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors relative ${
                  activeTab === "messages"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className="relative">
                  <MessageCircle className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
                </div>
                <span className="text-xs font-medium">Сообщения</span>
              </button>
            </div>
            {/* Home Indicator */}
            <div className="flex justify-center mt-2">
              <div className="w-32 h-1 bg-foreground/20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
