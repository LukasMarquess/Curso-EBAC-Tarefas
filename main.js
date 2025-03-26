$(document).ready(function() {

    $('form').on('submit', function(e) {

        const newTarefa = $('#tarefa').val();

        if(newTarefa === '') {
            e.preventDefault();
            alert('Digite uma tarefa!');
        }
        else{
            e.preventDefault();
            const newLine = $('<div class="Linha"></div>');

            $(`<li>${newTarefa}</li>`).appendTo(newLine);
            newLine.appendTo('ul');

            $('#tarefa').val('');
        }
    });

    $('ul').on('click', 'li', function() {
        if ($(this).css('text-decoration') === 'line-through solid rgb(0, 0, 0)') {
            $(this).css('text-decoration', 'none');
        } else {
            $(this).css('text-decoration', 'line-through');
        }
    });
});
