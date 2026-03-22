const cds = require('@sap/cds')

module.exports = class studentService extends cds.ApplicationService { init() {

  const { students } = cds.entities('studentService')

    this.on("READ", students, async req=>{
        return cds.run(req.query);
    })


  return super.init()
}}
