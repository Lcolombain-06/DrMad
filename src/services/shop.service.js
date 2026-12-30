import LocalSource from "@/services/localsource.service.js";

async function shopLoginFromLocalSource(data) {
  // récupération auprès de la source locale
  return LocalSource.shopLogin(data)
}
/*
async function shopLoginFromAPI(data) {
  // a écrire quand l'API est fonctionnelle
  return {}
}
 */

async function getAllVirusesFromLocalSource() {
  // récupération auprès de la source locale
  return LocalSource.getAllViruses()
}

/*
async function getAllVirusesFromAPI() {
  // a écrire quand l'API est fonctionnelle
  return {}
}
*/

async function shopLogin(data) {
  let response = null;
  try {
    // changer la méthode appelée quand cette fonctionnalité l'API est prête
    response = await shopLoginFromLocalSource(data)
  }
    // NB: le catch n'aura lieu que pour des requête vers l'API, s'il y a une erreur réseau
  catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de se loguer'  }
  }
  return response
}


async function getAllViruses() {
  let response = null;
  try {
    // changer la méthode appelée quand cette fonctionnalité l'API est prête
    response = await getAllVirusesFromLocalSource()
  }
  // NB: le catch n'aura lieu que pour des requête vers l'API, s'il y a une erreur réseau
  catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de récupérer la liste des viruses'  }
  }
  return response
}


async function getBasketFromLocalSource(userId) {
  return LocalSource.getBasket({ userId })
}

async function getBasket(userId) {
  let response = null
  try {
    response = await getBasketFromLocalSource(userId)
  }
  catch (err) {
    response = { error: 1, status: 404, data: 'erreur réseau, impossible de récupérer le panier' }
  }
  return response
}

async function updateBasketFromLocalSource(userId, basket) {
  return LocalSource.updateBasket({ userId, basket })
}

async function updateBasket(userId, basket) {
  let response = null
  try {
    response = await updateBasketFromLocalSource(userId, basket)
  }
  catch (err) {
    response = { error: 1, status: 404, data: 'erreur réseau, impossible de mettre à jour le panier' }
  }
  return response
}

async function createOrderFromLocalSource(userId, order) {
  return LocalSource.createOrder({ userId, order })
}

async function createOrder(userId, order) {
  let response = null
  try {
    response = await createOrderFromLocalSource(userId, order)
  }
  catch (err) {
    response = { error: 1, status: 404, data: 'erreur réseau, impossible de créer la commande' }
  }
  return response
}

async function payOrderFromLocalSource(userId, orderId) {
  return LocalSource.payOrder({ userId, orderId })
}

async function payOrder(userId, orderId) {
  let response = null
  try {
    response = await payOrderFromLocalSource(userId, orderId)
  }
  catch (err) {
    response = { error: 1, status: 404, data: 'erreur réseau, impossible de payer la commande' }
  }
  return response
}

export default {
  shopLogin,
  getAllViruses,
  getBasket,
  updateBasket,
  createOrder,
  payOrder
}