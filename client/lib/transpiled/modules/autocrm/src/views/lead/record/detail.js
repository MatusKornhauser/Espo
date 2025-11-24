Espo.define('autocrm:views/lead/record/detail', 'crm:views/lead/record/detail', function (Dep) {

    return Dep.extend({

        setupActionItems: function () {
            // Call parent implementation first
            Dep.prototype.setupActionItems.call(this);

            // Add new dropdown item
            this.dropdownItemList.push({
                name: 'findContacts',
                label: this.translate('Find contacts', 'labels', 'Lead') || 'Najdt kontakty',
                iconHtml: '<span class="fas fa-search"></span>'
            });
        },

        // Handler for the dropdown item (name -> actionFindContacts)
        actionFindContacts: function () {
            var email = this.model.get('emailAddress');

            if (!email) {
                this.notify(this.translate('Email address is empty', 'messages', 'Lead') || 'Email address is empty', 'warning');
                return;
            }

            var where = [
                {
                    type: 'equals',
                    attribute: 'emailAddress',
                    value: email
                }
            ];

            // Ask server for contacts with same email.
            // Response is usually { list: [ { attributes: {...} } ] } for entity lists,
            // but for safety we also handle a plain array.
            Espo.Ajax.getRequest('Contact', {
                where: where,
                maxSize: 50,
                select: 'firstName,lastName'
            }).then(function (response) {
                var list = response && response.list ? response.list : response || [];

                if (!list.length) {
                    alert('No contacts found for email: ' + email);
                    return;
                }

                var names = list.map(function (item) {
                    var attrs = item.attributes || item;
                    var first = attrs.firstName || '';
                    var last = attrs.lastName || '';
                    return (first + ' ' + last).trim();
                });

                alert('Contacts with email ' + email + ':\n\n' + names.join('\n'));
            }).catch(function () {
                alert('Error while searching contacts.');
            });
        }
    });
});
