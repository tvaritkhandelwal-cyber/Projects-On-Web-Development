function getBalence(){
    return Number(document.getElementById("balence").textContent)
}
function printBalence(num){
    document.getElementById("balence").textContent = num
}
function getAmount(){
    return Number(document.getElementById("amount").value)
}
function showMessage(str){
    document.getElementById("message").textContent = str
}
function isAmountValid(){
    let amt = document.getElementById("amount").value
    if(amt === ""){
        showMessage("Enter an Amount to be Credited")
        return false
    }else if(Number(amt) <= 0){
        showMessage("Amount must be greater than 0")
        return false
    }else{
        return true
    }
}

document.getElementById("credit-btn").addEventListener("click",function(){
    let amt = getAmount()
    let balence = getBalence()
    if(isAmountValid() === false){
        return;
    }
    let newBalence = balence + amt
    document.getElementById("balence").textContent = newBalence
})

document.getElementById("debit-btn").addEventListener("click",()=>{
    let amt = getAmount()
    let balence = getBalence()
    if(isAmountValid() === false){
        return;
    }
    if(amt >= balence){
        showMessage("Cannot debit more than amount in balance")
        return;
    }
    let newBalence = balence - amt
    document.getElementById("balence").textContent = newBalence
})