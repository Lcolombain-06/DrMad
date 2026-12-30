import { items, shopusers, bankaccounts, transactions } from '@/datasource/data.js'
import {v4 as uuidv4} from 'uuid'
import bcrypt from "bcryptjs"
/* Les fonctions ci-dessous doivent mimer ce que renvoie l'API en fonction des requêtes possibles.

  Dans certains cas, ces fonctions vont avoir des paramètres afin de filtrer les données qui se trouvent dans data.js
  Il est fortement conseillé que ces paramètres soient les mêmes que ceux qu'il faudrait envoyer à l'API.

  IMPORTANT : toutes les requêtes à l'API DOIVENT renvoyer un objet JSON au format {error: ..., status: ..., data: ...}
  Cela implique que toutes les foncitons ci-dessous renvoient un objet selon ce format.
 */

/**
 * Si le login et le mot de passe sont fournis, que le login correspond à un utilisateur existant,
 * shopLogin() renvoie un objet contenant uniquement l'id, le nom, le login, l'email
 * et un identifiant de session sous forme d'un uuid. Sinon, un texte d'erreur est renvoyé.
 * NB: pas de test du mot de passe dans cet exemple.
 * @param data
 * @returns {{error: number, status: number, data: string}|{error: number, status: number, data: {_id: string | *, name: string | *, login: string | *, email: string | *, session}}}
 */
function shopLogin(data) {
  if ((!data.login) || (!data.password)) return {error: 1, status: 404, data: 'aucun login/pass fourni'}

  // Test du login
  let user = shopusers.find(e => e.login === data.login)
  if (!user) return {error: 1, status: 404, data: 'login/pass incorrect'}

  // Test du mot de passe
  let password = data.password
  let result = bcrypt.compareSync(password, user.password);
  if(!result){
    return { error: 1, status: 404, data: 'login/pass incorrect' }
  }
  // générer un uuid de session pour l'utilisateur si non existant
  if (!user.session) {
    user.session = uuidv4()
  }
  // retourne uniquement les champs nécessaires
  let u = {
    _id: user._id,
    name: user.name,
    login: user.login,
    email: user.email,
    session: user.session
  }
  return {error: 0, status: 200, data: u}
}

/**
 * getAllViruses() renvoie un tableau d'items dont le format est le même que celui stockée en source locale (donc aussi en BdD côté API)
 * @returns {{error: number, data}}
 */
function getAllViruses() {
  return {error: 0, data: items}
}

/**
 * Si un n° est fourni et qu'il correspond à un compte existant, getAccountAmount() renvoie uniquement le solde
 * du compte, sinon un texte d'erreur.
 * @param number
 * @returns {{error: number, status: number, data: string}|{error: number, status: number, data: number | *}}
 */
function getAccountAmount(number) {
  if (!number) return {error: 1, status: 404, data: 'aucun numéro de compte bancaire fourni'}
  let account = bankaccounts.find(a => a.number === number)
  if (!account) return {error: 1, status: 404, data: 'numéro de compte bancaire incorrect'}
  return {error: 0, status: 200, data: account.amount}
}

/**
 * Si un n° est fourni et qu'il correspond à un compte existant, getAccountTransactions() renvoie uniquement le solde
 * du compte, sinon un texte d'erreur.
 * @param number
 * @returns {{error: number, status: number, data: ({_id: string, amount: number, account: string, date: {$date: string}, uuid: string}|{_id: string, amount: number, account: string, date: {$date: string}, uuid: string}|{_id: string, amount: number, account: string, date: {$date: string}, uuid: string})[]}|{error: number, status: number, data: string}}
 */
function getAccountTransactions(number) {
  if (!number) return {error: 1, status: 404, data: 'aucun numéro de compte bancaire fourni'}
  let account = bankaccounts.find(a => a.number === number)
  if (!account) return {error: 1, status: 404, data: 'numéro de compte bancaire incorrect'}
  // récupérer les transaction grâce à l'_id du compte
  let trans = transactions.filter(t => t.account === account._id)
  return {error: 0, status: 200, data: trans}
}

function createOrder(data) {
  if ((!data) || (!data.userId) || (!data.order)) {
    return { error: 1, status: 400, data: 'données manquantes pour créer la commande' }
  }
  let user = shopusers.find(e => e._id === data.userId)
  if (!user) return { error: 1, status: 404, data: 'utilisateur inconnu' }

  // Initialise le tableau orders si inexistant
  if (!user.orders) user.orders = []

  // Crée la nouvelle commande avec un identifiant unique et le statut en attente
  const newOrder = {
    _id: crypto.randomUUID(),
    date: new Date().toISOString(),
    items: JSON.parse(JSON.stringify(data.order.items)),
    total: data.order.total,
    status: 'waiting_payment'
  }

  user.orders.push(newOrder)
  // Vide le panier de l'utilisateur après création de la commande
  user.basket = { items: [] }

  return { error: 0, status: 200, data: JSON.parse(JSON.stringify(newOrder)) }
}

function payOrder(data) {
  if ((!data) || (!data.userId) || (!data.orderId)) {
    return { error: 1, status: 400, data: 'données manquantes pour le paiement' }
  }
  let user = shopusers.find(e => e._id === data.userId)
  if (!user) return { error: 1, status: 404, data: 'utilisateur inconnu' }
  if (!user.orders) return { error: 1, status: 404, data: 'aucune commande trouvée' }

  let order = user.orders.find(o => o._id === data.orderId)
  if (!order) return { error: 1, status: 404, data: 'commande inconnue' }

  order.status = 'finalized'
  return { error: 0, status: 200, data: JSON.parse(JSON.stringify(order)) }
}

export default{
  shopLogin,
  getAllViruses,
  getAccountAmount,
  getAccountTransactions,
  createOrder,
  payOrder
}