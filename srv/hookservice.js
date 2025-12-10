const cds = require('@sap/cds') //loads cap runtime
const { compileSources } = require('@sap/cds/lib/compile/cdsc')


module.exports = cds.service.impl(function(){
    const{Orders} = this.entities

    //before - validate inputs + defaults, validating qty
    this.before(['CREATE','UPDATE'],Orders, req=>{
        console.log(req.data)
        if(req.data.qty<=0){          
            req.error(400,'Quantity must be greater then zero')
        }
    })

    //on - logic , log and create record
    this.on('CREATE',Orders,async req=>{
        console.log("ON Handler:Creating Order",req.data)
        return INSERT.into(Orders).entries(reqdata)
    })
    this.after('READ',Orders,each=>{
        if(!each)return
        each.info = each.qty>5 ? "Bulk Order":"Normal Order"
    })
})